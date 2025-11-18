import React from 'react';

export default function AnimatedBrain() {
  return (
    <div className="brain-wrap" aria-hidden>
      <svg className="brain" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="g1" x1="0%" x2="100%" y1="0%" y2="100%">
            <stop offset="0%" stopColor="#7b61ff" />
            <stop offset="100%" stopColor="#2dd4bf" />
          </linearGradient>
        </defs>
        <g transform="translate(100 100)">
          <g className="rotor">
            <path d="M-50,-10 C-70,-40 -40,-80 0,-80 C40,-80 70,-40 50,-10 C90,-10 100,20 80,45 C100,70 80,100 50,90 C40,120 -40,120 -50,90 C-80,100 -100,70 -80,45 C-100,20 -90,-10 -50,-10 Z" fill="url(#g1)" opacity="0.95" />
            <circle cx="0" cy="0" r="10" fill="#fff" opacity="0.9" />
          </g>
          <g className="neurons">
            <circle className="n1" cx="-40" cy="-30" r="3" fill="#fff" />
            <circle className="n2" cx="20" cy="-50" r="3" fill="#fff" />
            <circle className="n3" cx="55" cy="10" r="3" fill="#fff" />
            <circle className="n4" cx="10" cy="40" r="3" fill="#fff" />
            <circle className="n5" cx="-30" cy="30" r="3" fill="#fff" />
            <path className="link" d="M-40 -30 C -10 -20 0 -10 20 -50" stroke="#fff" strokeWidth="0.8" fill="none" opacity="0.5" />
          </g>
        </g>
      </svg>
    </div>
  );
}
