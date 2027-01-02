const ink = '#32242a';
const cream = '#fff6db';

function Face({ x, y }: {x: number; y: number}) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g stroke="none">
        <ellipse cx="-12" cy="4" rx="4" ry="2" fill="#fa8f87"/>
        <ellipse cx="12" cy="4" rx="4" ry="2" fill="#fa8f87"/>
        <g className="sticker-eyes" fill={ink}>
          <ellipse cx="-9" rx="2.2" ry="3.1"/><ellipse cx="9" rx="2.2" ry="3.1"/>
        </g>
      </g>
      <path d="M-3 3Q0 7 3 3" strokeWidth="2.1" fill="none"/>
    </g>
  );
}

function Spark({x,y}: {x:number; y:number}) {
  return <path className="sticker-spark" transform={`translate(${x} ${y})`} fill="#ffcf50" strokeWidth="2.1" d="M0-10Q1-2 8 0Q1 1 0 10Q-2 1-8 0Q-1-2 0-10Z"/>;
}

function Server() {
  return <>
    <path d="M74 79C109 78 78 48 99 48" fill="none" strokeWidth="5"/>
    <path fill="#ee7869" d="M22 32 21 9Q23 4 41 23H65Q87 3 88 12L85 35"/>
    <path fill="#ffb7a7" stroke="none" d="M26 24V14L36 24M73 24L83 15 82 25"/>
    {[0,1,2].map(i=><g key={i} transform={`translate(0 ${i*22})`}>
      <rect x="15" y="24" width="76" height="23" rx="6" fill="#bf554e"/>
      <rect x="12" y="22" width="74" height="22" rx="6" fill={i ? '#fd8e78' : '#ffad93'}/>
      {i === 0 ? <Face x={49} y={32}/> : <>
        <path d="M21 30H47M21 35H38" strokeWidth="2.2"/>
        <circle cx="64" cy="32" r="3.5" fill={cream} strokeWidth="2"/>
        <circle className="sticker-light" cx="75" cy="32" r="3.5" fill="#aff7ab" strokeWidth="2"/>
      </>}
    </g>)}
    <path d="M21 90v4h10v-4m35 0v4h10v-4" fill={ink}/>
  </>;
}

function Monitor() {
  return <>
    <path d="M70 86Q107 95 94 63" fill="none" strokeWidth="4"/>
    <rect x="18" y="14" width="73" height="61" rx="8" fill="#668ca5"/>
    <rect x="14" y="11" width="69" height="62" rx="8" fill="#9accde"/>
    <rect x="22" y="19" width="53" height="38" rx="6" fill="#243140"/>
    <path d="M28 34V25H44" fill="none" stroke="#7195a8" strokeWidth="2.5"/>
    <path className="sticker-heart" d="M36 29h9v4h6v-4h9v4h4v8h-5v4h-5v5H43v-5h-5v-4h-5v-8h3Z" stroke="none" fill="#ff9eb4"/>
    <circle cx="70" cy="65" r="3.2" fill="#f6c45e" strokeWidth="2"/>
    <path d="M22 64h13m-9 10v5h42v-5M16 79H75L84 90v4H7v-4Z" fill={cream}/>
    <path d="M12 89h68M21 84h4m5 0h4m5 0h4m5 0h4m5 0h4m5 0h2" strokeWidth="2"/>
    <Spark x={89} y={18}/>
  </>;
}

function Atlas() {
  return <>
    <path fill="#f9de98" d="M11 32 38 23 68 33 90 25 99 78 70 91 40 80 6 92Z"/>
    <path fill="#9bc697" stroke="none" d="M12 52 29 41 50 51 45 70 26 66 9 82ZM67 54 91 36 96 73 75 78Z"/>
    <path d="M10 39Q25 57 45 54T66 63T84 83" stroke="#78bddd" strokeWidth="7" fill="none"/>
    <path d="M38 24 40 80M68 34 70 90" strokeWidth="2" fill="none"/>
    <path d="M17 70Q21 47 39 62T66 57" fill="none" strokeDasharray="3 5" strokeWidth="2.4"/>
    <path d="M14 68l9 8m-8 0 8-9"/>
    <g className="sticker-pin">
      <path d="M64 58C60 50 43 38 43 24C43-1 84-2 84 24C84 37 69 51 64 58Z" fill="#f76e69"/>
      <circle cx="63" cy="24" r="8.5" fill={cream}/>
      <path d="M50 19q2-6 8-7" stroke="white" fill="none"/>
    </g>
  </>;
}

function Disk() {
  return <>
    <path d="M18 13H75L92 30V89Q92 95 86 95H18Q13 95 13 90V18Q13 13 18 13Z" fill="#8474a8"/>
    <path d="M17 10H74L88 25V86Q88 91 83 91H17Q12 91 12 86V15Q12 10 17 10Z" fill="#b3a0e4"/>
    <path d="M27 10H70V40Q70 44 65 44H31Q27 44 27 40Z" fill="#d7d4cd"/>
    <path d="M53 16H64V37H53Z" fill={ink}/>
    <path d="M33 22 40 15M33 31 46 18" stroke="white" strokeWidth="2"/>
    <path d="M23 91V58Q23 53 28 53H72Q77 53 77 58V91Z" fill={cream}/>
    <path d="M25 84H75" stroke="#e78788" strokeWidth="5"/>
    <Face x={50} y={67}/><Spark x={84} y={43}/>
  </>;
}

function Phone() {
  return <>
    <path d="M67 27Q97 40 81 61T90 81" strokeDasharray="2 5" strokeWidth="4" fill="none"/>
    <path d="M87 72C68 61 75 88 90 90C107 72 98 62 87 72Z" fill="#ff7790"/>
    <rect x="29" y="4" width="9" height="21" rx="3" fill="#ce6982"/>
    <rect x="24" y="13" width="51" height="82" rx="10" fill="#c65f7d"/>
    <rect x="20" y="11" width="51" height="81" rx="10" fill="#ffacc3"/>
    <rect x="26" y="23" width="39" height="32" rx="4" fill="#dbecce"/>
    <path d="M40 17H52M35 58h21" strokeWidth="2.4"/>
    <Face x={45} y={37}/>
    {Array.from({length:9},(_,i)=><rect key={i} x={27+i%3*13} y={63+Math.floor(i/3)*8} width="10" height="5" rx="2.5" strokeWidth="1.5" fill={i===4?'#fdd365':cream}/>)}
    <Spark x={83} y={20}/>
  </>;
}

function Loupe() {
  return <>
    <path d="M61 61 89 89" strokeWidth="17"/>
    <path d="M61 61 89 89" stroke="#e3675c" strokeWidth="11"/>
    <circle cx="41" cy="41" r="33" fill="#efb64b"/>
    <circle cx="41" cy="41" r="26" fill="#d5edf5"/>
    <path d="M22 35Q24 27 32 23" stroke="white" strokeWidth="5" fill="none"/>
    <g className="sticker-bug">
      <path d="M30 41l-6-4m6 10-7 5m12 1-2 7m17-19 7-5m-6 11 8 3m-13 3 3 7M37 32l-4-6m11 6 4-6" strokeWidth="2.4"/>
      <circle cx="41" cy="36" r="7" fill={ink}/>
      <ellipse cx="41" cy="46" rx="11" ry="10" fill="#fa7260"/>
      <path d="M41 38V55M35 44v1m12-2v1" strokeWidth="2.5"/>
    </g>
    <Spark x={81} y={20}/>
  </>;
}

function Tools() {
  return <>
    <path d="M32 49 15 17 25 12 44 48" fill="#f7c050"/>
    <path d="M15 17 13 6 25 12Z" fill={cream}/>
    <path d="M55 52 71 25Q70 7 84 8L79 20 87 23 95 13Q98 29 83 31L69 56" fill="#a8b9c6"/>
    <path d="M40 45V21Q40 12 47 12H58Q63 12 63 19V45H56V20H48V45Z" fill="#ed7967"/>
    <rect x="10" y="39" width="84" height="51" rx="8" fill="#509180"/>
    <rect x="9" y="38" width="81" height="47" rx="7" fill="#89c3ab"/>
    <path d="M10 55H89M19 75v-9" strokeWidth="2.4"/>
    <rect x="19" y="49" width="11" height="13" rx="2" fill="#ffcf66"/>
    <rect x="68" y="49" width="11" height="13" rx="2" fill="#ffcf66"/>
    <Face x={49} y={69}/>
  </>;
}

function Bot() {
  return <>
    <path d="M51 13V28M28 75v15h45V75" fill="#ceb1eb" strokeWidth="4"/>
    <circle className="sticker-light" cx="51" cy="12" r="7" fill="#f87c68"/>
    <rect x="6" y="42" width="89" height="24" rx="7" fill="#ec7e72"/>
    <rect x="14" y="25" width="73" height="55" rx="16" fill={cream}/>
    <rect x="21" y="36" width="59" height="33" rx="12" fill="#3c3845"/>
    <g className="sticker-eyes" stroke="#a7efd9" strokeWidth="5"><path d="M35 47v6m30-6v6"/></g>
    <path d="M45 55q5 8 10 0" stroke="#fff7dc" fill="none"/>
    <path d="M28 58h6m31 0h6" stroke="#f49196" strokeWidth="4"/>
    <Spark x={82} y={21}/><Spark x={14} y={80}/>
  </>;
}

const drawings = [Server, Monitor, Atlas, Disk, Phone, Loupe, Tools, Bot];

export default function Sticker({index}: {index: number}) {
  const Art = drawings[index];
  return (
    <svg className="tool-sticker" viewBox="0 0 104 104" aria-hidden="true" stroke={ink} strokeWidth="3.3" strokeLinejoin="round" strokeLinecap="round">
      <Art/>
    </svg>
  );
}
