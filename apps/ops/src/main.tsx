import React from 'react';
import { createRoot } from 'react-dom/client';

function App(){
  return (
    <div style={{minHeight:'100vh', background:'#0b0b0b', color:'#eaeaea', fontFamily:'ui-sans-serif, system-ui'}}>
      <div style={{padding:'12px', borderBottom:'1px solid #222'}}>Vánagandr Ops — GM Console (Scaffold)</div>
      <div style={{display:'grid', gridTemplateColumns:'280px 1fr', height:'calc(100vh - 48px)'}}>
        <aside style={{borderRight:'1px solid #222', padding:'12px'}}>
          <h3>Controls</h3>
          <ul style={{lineHeight:'2.0'}}>
            <li>Phase Slider</li>
            <li>Push Anomaly</li>
            <li>Reveal Fragment</li>
            <li>Send Transmission</li>
            <li>Content Authoring</li>
          </ul>
        </aside>
        <main style={{padding:'12px'}}>
          <p>This is the hidden GM app. We’ll wire it to the API via WebSockets & REST.</p>
        </main>
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App/>);
