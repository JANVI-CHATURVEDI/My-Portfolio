import { useId } from 'react';
import './coast.css';

function LocalTrain() {
  const coach = useId();
  return (
    <svg viewBox="0 0 522 42" className="coast-train" fill="var(--rail-ink)" aria-hidden="true">
      <defs>
        <g id={coach}>
          <path d="M6 14V9h18v5m17 0V8h28v6m33 0V8h28v6m16 0v-4h19v4M3 32h166v5H3zM15 36h21v5H15zm120 0h21v5h-21zM49 36h76v3H49z" />
          <rect x="1" y="12" width="170" height="23" rx="3" fill="var(--coach)" stroke="var(--rail-ink)" strokeWidth="1.6" />
          <path d="M2 14h168v1H2zm0 13h168v3H2z" fill="var(--stripe)" />
          <path d="M2 31h168v1H2z" fill="var(--trim)" />
          <g display="var(--day-paint)">
            <path d="M2 29h168v5H2z" fill="#bc3829" />
            <path d="M2 30h168v1H2z" fill="var(--trim)" />
            <path d="M7 10h16v2H7zm35-1h26v3H42zm61 0h26v3h-26zm44 2h17v1h-17z" fill="#8495ab" />
          </g>
          {[13, 75, 137].map((x) => (
            <g key={x} transform={`translate(${x} 0)`}>
              <path d="M0 34V16h21v18M10.5 16v18" stroke="var(--door)" strokeWidth=".9" fill="none" />
              <path d="M2 18h7v7H2zm10 0h7v7h-7z" fill="var(--glass)" />
            </g>
          ))}
          {[37, 99].map((x) => (
            <g key={x} transform={`translate(${x} 18)`}>
              <rect width="35" height="8" rx="1.5" fill="var(--glass)" />
              <path display="var(--day-paint)" d="M1 1h33v3H1zm1 4h4v1H2zm23 0h6v1h-6z" fill="#5198b6" />
              <path d="M10 0h1v8h-1zm13 0h1v8h-1z" fill="var(--coach)" />
              <path d="M4 8l5-8h4L8 8zm14 0 5-8h2l-5 8z" fill="white" opacity=".32" />
            </g>
          ))}
          <path d="M2 17h8v9H2zm159 0h9v9h-9z" fill="var(--glass)" />
        </g>
      </defs>
      <path d="M150 31h225v4H150z" />
      <use href={`#${coach}`} x="1" />
      <use href={`#${coach}`} x="175" />
      <use href={`#${coach}`} x="349" />
      <path d="M249 12l-12-6 15-5h11m-10 1 12 5-15 5" stroke="var(--rail-ink)" strokeWidth="1.5" fill="none" />
      <path d="M3 28h5v3H3zm511 0h5v3h-5z" fill="var(--lamp)" />
    </svg>
  );
}

export default function CoastScene({ railway = false }: { railway?: boolean }) {
  return (
    <div className="coast" aria-hidden="true">
      <svg className="coast-water" viewBox="0 0 760 272">
        <path d="M191 174h7v1h-7zm48 8h3v-3h1v3h3v1h-3v3h-1v-3h-3zm33-16h8v1h-8zm-16 37h5v1h-5z" />
        <path d="M206 189h11v1h-11zm16-26h5v1h-5zm57 29h3v-3h1v3h3v1h-3v3h-1v-3h-3zm35-18h6v1h-6z" />
        <path d="M224 197h3v-3h1v3h3v1h-3v3h-1v-3h-3zm30-22h9v1h-9zm46 10h6v1h-6zm-121-5h6v1h-6z" />
      </svg>
      <div className="coast-sky">
        {[0, 1, 2].map((index) => (
          <svg key={index} viewBox="0 0 28 12" fill="currentColor" className="coast-gull">
            <path d="M0 1Q8-1 14 6Q19 0 28 1Q19 3 14 11Q9 3 0 1" />
          </svg>
        ))}
      </div>
      <span className="coast-meteor" />
      {railway && (
        <div className="coast-track">
          <LocalTrain />
        </div>
      )}
    </div>
  );
}
