import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';

function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const sampleQuestions = [
  { id: 1, q: 'You see a product price reduced from $100 to $70, are you more likely to think it is a good deal?', options: ['Yes', 'No'] },
  { id: 2, q: 'When researching, do you prefer sources that agree with your viewpoint?', options: ['Always', 'Sometimes', 'Rarely'] },
];

export default function Quiz() {
  const query = useQuery();
  const focus = query.get('focus');
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    if (focus) {
      // prefill or adjust quiz based on focus (placeholder behavior)
      console.log('Focused quiz for', focus);
    }
  }, [focus]);

  function setAnswer(qid, value) {
    setAnswers(prev => ({ ...prev, [qid]: value }));
  }

  function submit() {
    // naive scoring placeholder
    alert('Quiz submitted — demo only. Answers: ' + JSON.stringify(answers));
  }

  return (
    <div className="page container" style={{padding: '2rem'}}>
      <h2>Bias Self-Assessment Quiz</h2>
      {focus && <p style={{color:'#475569'}}>Focused on: <strong>{focus}</strong></p>}

      <div>
        {sampleQuestions.map(q => (
          <div key={q.id} style={{borderBottom: '1px solid rgba(15,23,42,0.04)', padding: '1rem 0'}}>
            <p style={{margin:0}}>{q.q}</p>
            <div style={{display:'flex', gap:'.5rem', marginTop: '.5rem'}}>
              {q.options.map(opt => (
                <button key={opt} className="btn ghost" onClick={() => setAnswer(q.id, opt)}>{opt}</button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{marginTop: '1rem'}}>
        <button className="btn primary" onClick={submit}>Submit</button>
        <Link to="/" style={{marginLeft: '1rem'}}>Back</Link>
      </div>
    </div>
  );
}
