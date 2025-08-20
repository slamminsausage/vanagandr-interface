import React from 'react';
import { createRoot } from 'react-dom/client';
import { StatusStrip } from '@vanagandr/ui';

function App(){
  return (
    <div style={{minHeight:'100vh', background:'#060b18', color:'#dbe7ff'}}>
      <StatusStrip fuel={92} hull={87} phase={1}/>
      <div style={{display:'grid', gridTemplateColumns:'280px 1fr', gap:'12px', padding:'12px'}}>
        <nav style={{borderRight:'1px solid rgba(255,255,255,0.07)', paddingRight:12}}>
          <h3>Vánagandr OS</h3>
          <ul style={{lineHeight:'2.0'}}>
            <li>Bridge (Dashboard)</li>
            <li>Crew Manifest</li>
            <li>Ship Systems</li>
            <li>Data Core</li>
            <li>Comms</li>
            <li>Mission Board</li>
          </ul>
        </nav>
        <main>
          <h2>Bridge</h2>
          <p>Welcome aboard. This is the diegetic player UI scaffold.</p>
          <p>We’ll wire WebSockets, magic-link auth, character sheets, and terminals next.</p>
        </main>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App/>);
