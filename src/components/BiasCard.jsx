import React, { useState } from 'react';

export default function BiasCard({ bias }) {
  const [open, setOpen] = useState(false);
  const biasId = bias._id || bias.id;

  return (
    <article className="bias-card" style={{border:'1px solid rgba(15,23,42,0.06)', padding: '1rem', borderRadius: 12}}>
      <h3 style={{margin:0}}>{bias.name}</h3>
      <small style={{color:'#64748b'}}>{bias.category}</small>
      <p style={{color:'#334155'}}>
        {open ? (
          <>
            {bias.description}
            {bias.example && <><br/><br/><strong>Example:</strong> {bias.example}</>}
          </>
        ) : bias.description}
      </p>
      <div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap'}}>
        <button className="btn primary" onClick={() => setOpen(s => !s)}>{open ? 'Collapse' : 'Read More'}</button>
        <a className="btn ghost" href={`/quiz?focus=${biasId}`}>Take a related quiz</a>
      </div>
    </article>
  );
}
