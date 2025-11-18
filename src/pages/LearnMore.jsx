import React from 'react';
import { Link } from 'react-router-dom';

export default function LearnMore() {
  return (
    <div className="page container" style={{padding: '2rem'}}>
      <h2>Learn More</h2>
      <p>Deep dives, case studies, and guided lessons about cognitive biases.</p>

      <section style={{marginTop: '1rem'}}>
        <h3>Case study: The Stock Market and Herding</h3>
        <p>Short summary... (expandable in future)</p>
      </section>

      <div style={{marginTop: '1.25rem'}}>
        <Link to="/explore" className="btn primary">Go to Bias Library</Link>
      </div>
    </div>
  );
}
