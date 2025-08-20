import { Router } from 'itty-router'

// Durable Object class declaration
export class Room {
  state: DurableObjectState;
  sessions: WebSocket[];

  constructor(state: DurableObjectState, env: any) {
    this.state = state;
    this.sessions = [];
  }

  async fetch(request: Request) {
    const url = new URL(request.url);
    if (url.pathname === "/ws" && request.headers.get("Upgrade") === "websocket") {
      const pair = new WebSocketPair();
      const [client, server] = Object.values(pair) as [WebSocket, WebSocket];

      server.accept();
      this.sessions.push(server);

      server.addEventListener('message', (ev) => {
        // Broadcast to everyone in the room
        for (const s of this.sessions) {
          try { s.send(ev.data); } catch {}
        }
      });

      server.addEventListener('close', () => {
        this.sessions = this.sessions.filter(s => s !== server);
      });

      return new Response(null, { status: 101, webSocket: client });
    }

    return new Response('Room OK', { status: 200 });
  }
}

type Env = {
  DB: D1Database,
  ROOM: DurableObjectNamespace,
  BUCKET: R2Bucket,
  CORS_ORIGIN: string
}

const router = Router();

router.get('/health', () => json({ ok: true, service: 'worker' }));

// Minimal D1 table bootstrap
router.get('/bridge/sheets/:id', async (req: any, env: Env) => {
  const id = req.params.id;
  const row = await env.DB.prepare('select id, name, sheet_json from sheets where id = ?').bind(id).first();
  if (!row) return json({ error: 'not_found' }, 404);
  return json({ id: row.id, name: row.name, sheet: JSON.parse(row.sheet_json) });
});

router.post('/bridge/sheets/:id', async (req: any, env: Env) => {
  const id = req.params.id;
  const body = await req.json();
  // TODO: auth/ownership checks
  await env.DB.prepare('update sheets set sheet_json = ?, updated_at = CURRENT_TIMESTAMP where id = ?')
    .bind(JSON.stringify(body.sheet || {}), id).run();
  return json({ ok: true });
});

// WebSocket endpoint -> routes to Durable Object Room by "campaign" or "room" query
router.get('/events/ws', async (req: any, env: Env) => {
  const url = new URL(req.url);
  const roomName = url.searchParams.get('room') || 'default';
  const id = env.ROOM.idFromName(roomName);
  const stub = env.ROOM.get(id);
  const upgrade = new Request('https://dummy/ws', { headers: { Upgrade: 'websocket' }});
  const resp = await stub.fetch(upgrade);
  return new Response(null, { status: 101, webSocket: (resp as any).webSocket });
});

// Simple R2 example (list)
router.get('/media/list', async (req: any, env: Env) => {
  const objects = await env.BUCKET.list();
  return json({ keys: objects.objects.map(o => o.key) });
});

// CORS wrapper
async function handleWithCors(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
  let resp: Response;
  try {
    resp = await router.handle(request, env, ctx);
    if (!resp) resp = new Response('Not Found', { status: 404 });
  } catch (err: any) {
    resp = json({ error: 'internal_error', message: err?.message || 'unknown' }, 500);
  }
  const origin = env.CORS_ORIGIN || '*';
  const headers = new Headers(resp.headers);
  headers.set('Access-Control-Allow-Origin', origin);
  headers.set('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  headers.set('Access-Control-Allow-Headers', 'Content-Type,Authorization');
  return new Response(await resp.text(), { status: resp.status, headers });
}

export default {
  fetch: handleWithCors,
  async scheduled(controller: ScheduledController, env: Env, ctx: ExecutionContext) {}
}

function json(data: any, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' }});
}
