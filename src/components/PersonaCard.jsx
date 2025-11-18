import React from 'react';

const descriptions = {
  'The Analyzer': 'Methodical and evidence-driven. Watch for over-analysis and confirmation traps.',
  'The Doubter': 'Sensitive to emotions and context. Watch for negativity bias and social influence.',
  'The Quick Decider': 'Makes fast calls. Watch for anchoring and availability effects.'
};

export default function PersonaCard({ persona }) {
  return (
    <div style={{border:'1px solid rgba(15,23,42,0.06)', padding:'1rem', borderRadius:12, maxWidth:560}}>
      <h3>{persona.name}</h3>
      <p style={{color:'#475569'}}>{descriptions[persona.name]}</p>

      <div style={{display:'flex', gap:'.5rem', marginTop:'.5rem'}}>
        <button className="btn ghost">Share your Bias Profile</button>
        <button className="btn">Save to Profile</button>
      </div>
    </div>
  );
}
