export default function FarmIllustration({ variant = 0, label = 'An illustrated farm among green fields' }) {
  const barns = ['#d87951', '#e3b15c', '#b96857', '#7f9ba5'];
  const skies = ['#dfece7', '#e8eedc', '#e0ecef', '#e4e9df'];
  return (
    <svg className="farm-illustration" viewBox="0 0 800 560" role="img" aria-label={label}>
      <rect width="800" height="560" fill={skies[variant % 4]} />
      <circle cx="643" cy="115" r="48" fill="#f3d582" />
      <path d="M0 240Q180 130 360 235T800 190V560H0Z" fill="#a6b994" />
      <path d="M0 325Q230 185 450 285T800 245V560H0Z" fill="#7d9b72" />
      <path d="M0 385Q250 270 500 375T800 330V560H0Z" fill="#4c7753" />
      <path d="M0 560 320 348 420 348 280 560Z" fill="#c5cf98" />
      <path d="m360 560 140-196 300 95v101Z" fill="#9bb46c" />
      <g stroke="#6a934e" strokeWidth="9" opacity=".6">
        <path d="m420 560 125-175m-55 175 110-157m-40 157 99-138m-29 138 83-121m-13 121 69-102" />
      </g>
      <g transform="translate(240 205)">
        <rect x="0" y="65" width="185" height="132" fill={barns[variant % 4]} />
        <path d="m-20 70 112-84 113 84Z" fill="#294d3d" />
        <rect x="65" y="118" width="56" height="79" fill="#f4e9cc" />
        <path d="M93 120v77m-28-76 56 76m0-76-56 76" stroke="#bdac8b" strokeWidth="3" />
        <rect x="74" y="49" width="37" height="35" fill="#f4e9cc" />
        <path d="M92 49v35m-18-17h37" stroke="#294d3d" strokeWidth="3" />
        <path d="M185 85h95v112h-95Z" fill="#b9c4b5" />
        <path d="M178 85q55-75 110 0Z" fill="#e1e4d7" />
        <path d="M200 108h65m-65 20h65m-65 20h65m-65 20h65" stroke="#91a48c" strokeWidth="3" />
      </g>
      <g fill="#315c44">
        <ellipse cx="132" cy="267" rx="43" ry="64" /><ellipse cx="688" cy="303" rx="47" ry="69" />
      </g>
      <g stroke="#244532" strokeWidth="9"><path d="M132 284v90m556-65v88" /></g>
      <g stroke="#e9e3c7" strokeWidth="7" fill="none">
        <path d="M43 400 213 353M45 420l168-47M55 387v50m49-64v50m49-64v50m49-64v50" />
      </g>
      <g transform="translate(563 374)">
        <ellipse cx="0" cy="0" rx="27" ry="15" fill="#f4f0db" /><circle cx="27" cy="-4" r="10" fill="#f4f0db" />
        <path d="M-16 9v19M11 10v18" stroke="#294d3d" strokeWidth="5" /><ellipse cx="-4" cy="-3" rx="9" ry="10" fill="#294d3d" />
      </g>
      <g fill="#f8f8ec" opacity=".8"><ellipse cx="145" cy="105" rx="61" ry="12" /><ellipse cx="396" cy="77" rx="45" ry="9" /></g>
    </svg>
  );
}
