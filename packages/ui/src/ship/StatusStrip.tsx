import React from 'react';

export function StatusStrip(props:{fuel?:number; hull?:number; phase?:number}){
  const { fuel=100, hull=100, phase=0 } = props;
  return (
    <div style={{
      display:'grid',
      gridTemplateColumns:'1fr 1fr 1fr',
      gap:'8px',
      padding:'8px',
      borderBottom:'1px solid rgba(255,255,255,0.1)',
      background:'linear-gradient(90deg, #0b1020, #101a2e)',
      color:'#cfe8ff',
      fontFamily:'ui-sans-serif, system-ui',
      fontSize:14
    }}>
      <div>Fuel: <strong>{fuel}%</strong></div>
      <div>Hull: <strong>{hull}%</strong></div>
      <div>Shard Waveform: <strong>Phase {phase}</strong></div>
    </div>
  );
}
