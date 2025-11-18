import React, { useState } from 'react';
import PersonaCard from '../components/PersonaCard';
import { Link, useNavigate } from 'react-router-dom';

const questions = [
  { id: 'decision', q: 'How do you usually make decisions?', options: ['Fast', 'Analytical', 'Emotional'] },
  { id: 'trust', q: 'Would you rather trust data or instinct?', options: ['Data', 'Instinct'] },
  { id: 'debate', q: 'Do you enjoy debates?', options: ['Yes', 'No'] },
];

function computePersona(answers) {
  // simple heuristic to assign a persona
  const score = { Analytical: 0, Emotional: 0, Quick: 0 };
  if (answers.decision === 'Analytical') score.Analytical += 2;
  if (answers.decision === 'Fast') score.Quick += 2;
  if (answers.decision === 'Emotional') score.Emotional += 2;
  if (answers.trust === 'Data') score.Analytical += 1; else score.Emotional += 1;
  if (answers.debate === 'Yes') score.Quick += 1; else score.Analytical += 0;

  const max = Object.keys(score).sort((a,b) => score[b]-score[a])[0];
  const personaNames = {
    Analytical: 'The Analyzer',
    Emotional: 'The Doubter',
    Quick: 'The Quick Decider'
  };

  return { key: max, name: personaNames[max], scores: score };
}

export default function StartJourney() {
  const [answers, setAnswers] = useState({});
  const [persona, setPersona] = useState(null);
  const navigate = useNavigate();

  function setAnswer(qid, value) {
    setAnswers(prev => ({ ...prev, [qid]: value }));
  }

  function finish() {
    const p = computePersona(answers);
    setPersona(p);
    try { localStorage.setItem('bias_persona', JSON.stringify(p)); } catch(e) {}
  }

  return (
    <div className="page container" style={{padding:'2rem'}}>
      <h2>Start Your Bias Journey</h2>
      <p>Answer three quick questions and get a starting Bias Persona.</p>

      {!persona ? (
        <div>
          {questions.map(q => (
            <div key={q.id} style={{marginTop: '1rem'}}>
              <p style={{margin:0}}>{q.q}</p>
              <div style={{display:'flex', gap:'.5rem', marginTop:'.5rem'}}>
                {q.options.map(opt => (
                  <button key={opt} className="btn ghost" onClick={() => setAnswer(q.id, opt)}>{opt}</button>
                ))}
              </div>
            </div>
          ))}

          <div style={{marginTop: '1rem'}}>
            <button className="btn primary" onClick={finish}>Finish</button>
            <Link to="/" style={{marginLeft:'1rem'}}>Cancel</Link>
          </div>
        </div>
      ) : (
        <div>
          <PersonaCard persona={persona} />
          <div style={{marginTop: '1rem'}}>
            <button className="btn primary" onClick={() => navigate('/explore')}>Start Exploring</button>
          </div>
        </div>
      )}
    </div>
  );
}
