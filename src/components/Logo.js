const Logo = ({ width = 200, variant = 'full' }) => {
  if (variant === 'icon') {
    return (
      <svg width="44" height="44" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Tribe King Properties Icon">
        <polygon points="22,2 42,38 2,38" fill="none" stroke="#C9A84C" strokeWidth="2.5"/>
        <polygon points="22,10 35,35 9,35" fill="rgba(201,168,76,0.12)" stroke="#C9A84C" strokeWidth="1"/>
        <line x1="22" y1="2" x2="22" y2="38" stroke="#C9A84C" strokeWidth="1" opacity="0.4"/>
        <circle cx="22" cy="22" r="4" fill="#C9A84C"/>
        <circle cx="22" cy="22" r="2" fill="#0A0A0A"/>
      </svg>
    );
  }

  return (
    <svg width={width} height={width * 0.32} viewBox="0 0 260 84" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Tribe King Properties Logo">
      {/* Crown/Triangle Icon */}
      <g transform="translate(0, 4)">
        <polygon points="34,2 54,72 14,72" fill="none" stroke="#C9A84C" strokeWidth="2.2"/>
        <polygon points="34,16 46,68 22,68" fill="rgba(201,168,76,0.1)" stroke="#C9A84C" strokeWidth="1.2"/>
        <line x1="34" y1="2" x2="34" y2="72" stroke="#C9A84C" strokeWidth="1" opacity="0.5"/>
        <circle cx="34" cy="40" r="5" fill="#C9A84C"/>
        <circle cx="34" cy="40" r="2.5" fill="#0A0A0A"/>
        {/* Stars */}
        <circle cx="20" cy="22" r="1.5" fill="#C9A84C" opacity="0.7"/>
        <circle cx="48" cy="22" r="1.5" fill="#C9A84C" opacity="0.7"/>
        <circle cx="34" cy="8" r="2" fill="#E8C97A"/>
      </g>

      {/* TRIBE KING text */}
      <text x="68" y="40" fontFamily="Georgia, serif" fontWeight="700" fontSize="22" fill="#FAFAFA" letterSpacing="4">
        TRIBE KING
      </text>
      {/* PROPERTIES text */}
      <text x="68" y="62" fontFamily="Georgia, serif" fontWeight="400" fontSize="13" fill="#C9A84C" letterSpacing="6">
        PROPERTIES
      </text>

      {/* Gold underline */}
      <line x1="68" y1="68" x2="248" y2="68" stroke="#C9A84C" strokeWidth="1" opacity="0.5"/>
    </svg>
  );
};

export default Logo;
