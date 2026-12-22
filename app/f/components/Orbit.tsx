import { useId } from 'react';

// Shared artwork for the lock screen and workspace. Each instance owns its SVG IDs.
export function Planet({ compact = false }: { compact?: boolean }) {
  const id = useId().replaceAll(':', '');
  const fill = (key: string) => 'url(#' + id + key + ')';
  if (compact)
    return (
      <svg width="37" height="37" viewBox="0 0 40 40" fill="none" aria-hidden="true">
        <g transform="rotate(-28 20 20)">
          <circle cx="20" cy="20" r="13" fill="currentColor" />
          <path d="M7 17Q1 18 1 20C1 26 39 26 39 20Q39 18 33 17" stroke="currentColor" strokeWidth="2" />
          <path d="M7 21Q20 25 33 21" stroke="#141518" strokeWidth="2.5" />
        </g>
        <path d="M32 1l1.3 4L37 6l-3.7 1-1.3 4-1.3-4L27 6l3.7-1Z" fill="currentColor" />
      </svg>
    );
  return (
    <svg className="planet" viewBox="0 0 620 460" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id={id + 'sun'} cx=".25" cy=".17" r=".85">
          <stop stopColor="#fff9ce" />
          <stop offset=".36" stopColor="#ffda78" />
          <stop offset=".7" stopColor="#eb923f" />
          <stop offset=".91" stopColor="#9b4626" />
          <stop offset="1" stopColor="#3f2523" />
        </radialGradient>
        <linearGradient id={id + 'ring'} x2="1" y2="0">
          <stop stopColor="#af6c3c" />
          <stop offset=".23" stopColor="#ffe8ad" />
          <stop offset=".6" stopColor="#ffc759" />
          <stop offset="1" stopColor="#fff6d9" />
        </linearGradient>
        <clipPath id={id + 'disc'}>
          <circle r="147" />
        </clipPath>
        <filter id={id + 'grain'}>
          <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <path id={id + 'star'} d="M0-12Q1-1 10 0Q1 1 0 12Q-1 1-10 0Q-1-1 0-12" fill="#fff0bb" />
      </defs>
      {Array.from({ length: 68 }, (_, i) => (
        <circle
          key={i}
          cx={((i * 193) % 592) + 14}
          cy={((i * i * 43) % 422) + 18}
          r={(i % 4) * 0.38 + 0.4}
          fill="#fff5d8"
          opacity={0.25 + (i % 6) * 0.11}
        />
      ))}
      <g className="glints">
        {[
          [97, 156],
          [459, 64],
          [519, 315],
          [213, 412],
          [312, 35],
        ].map(([x, y], i) => (
          <use
            href={'#' + id + 'star'}
            key={i}
            transform={'translate(' + x + ' ' + y + ') scale(' + (i % 2 ? 1.25 : 0.78) + ')'}
          />
        ))}
      </g>
      <g className="float-planet">
        <g transform="translate(310 223) rotate(-23)">
          <ellipse rx="302" ry="88" stroke="#ffe8b9" strokeOpacity=".32" strokeDasharray="2 6" />
          {[244, 255, 266, 279, 291].map((r, i) => (
            <path
              key={r}
              d={'M-' + r + ' 0 a' + r + ' ' + r * 0.23 + ' 0 1 1 ' + r * 2 + ' 0'}
              stroke={fill('ring')}
              strokeWidth={[1, 4, 13, 2, 1][i]}
            />
          ))}
          <circle r="147" fill={fill('sun')} />
          <g clipPath={fill('disc')}>
            {Array.from({ length: 66 }, (_, i) => (
              <path
                key={i}
                d={'M-165 ' + (i * 5 - 197) + ' q115 ' + (80 + 20 * Math.sin(i / 6)) + ' 330 6'}
                stroke={i % 5 === 0 ? '#fffade' : '#772804'}
                strokeWidth={1.6 + 1.4 * Math.cos(i / 3)}
                strokeOpacity={0.08 + (i % 7) * 0.018}
              />
            ))}
            <path d="M-170 14 Q-32 151 165 25" stroke="#612d23" strokeWidth="19" opacity=".28" />
            <path d="M-153 28 Q-62 221 163 99" fill="#351529" opacity=".25" />
            <rect
              x="-150"
              y="-150"
              width="300"
              height="300"
              filter={fill('grain')}
              opacity=".25"
              style={{ mixBlendMode: 'multiply' }}
            />
          </g>
          {[244, 255, 266, 279, 291].map((r, i) => (
            <path
              key={r}
              d={'M-' + r + ' 0 a' + r + ' ' + r * 0.23 + ' 0 1 0 ' + r * 2 + ' 0'}
              stroke={fill('ring')}
              strokeWidth={[1, 4, 13, 2, 1][i]}
            />
          ))}
          <circle className="satellite" cx="-200" cy="-113" r="24" fill={fill('sun')} />
          <circle cx="152" cy="140" r="11" fill={fill('sun')} />
        </g>
      </g>
    </svg>
  );
}

export function Brand() {
  return (
    <span className="brand">
      <Planet compact />
      Personal area
    </span>
  );
}

export function WorkspaceArt({ finance }: { finance: boolean }) {
  return (
    <svg className="tool-art" viewBox="0 0 220 150" fill="none" aria-hidden="true">
      <defs>
        {finance ? (
          <>
            <linearGradient id="gold-face" x2=".7" y2="1">
              <stop stopColor="#fff8cf" />
              <stop offset=".62" stopColor="#ffd464" />
              <stop offset="1" stopColor="#e8902a" />
            </linearGradient>
            <linearGradient id="gold-edge">
              <stop stopColor="#b96608" />
              <stop offset=".25" stopColor="#ffde80" />
              <stop offset=".68" stopColor="#d3872a" />
              <stop offset="1" stopColor="#a25613" />
            </linearGradient>
          </>
        ) : (
          <linearGradient id="mint-face" x2=".8" y2="1">
            <stop stopColor="#e6fff1" />
            <stop offset="1" stopColor="#70cfb4" />
          </linearGradient>
        )}
      </defs>
      <ellipse cx="108" cy="131" rx="87" ry="11" fill="black" opacity=".25" />
      {finance ? (
        <>
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i} transform={'translate(84 ' + (117 - i * 13) + ')'}>
              <path d="M-48-11V0a48 16 0 0 0 96 0v-11" fill="url(#gold-edge)" stroke="#b26a26" />
              <ellipse rx="48" ry="16" cy="-11" fill="url(#gold-face)" stroke="#ffe7a0" strokeWidth="2" />
            </g>
          ))}
          <g className="coin">
            <g transform="translate(148 75) rotate(23)">
              <ellipse rx="39" ry="49" cx="-6" fill="url(#gold-edge)" />
              <ellipse rx="39" ry="49" fill="url(#gold-face)" stroke="#fff0a8" strokeWidth="2" />
              <ellipse rx="32" ry="41" stroke="#d28825" strokeWidth="2" />
              <path
                d="M-12-19H11M-12-10H11M-8-19C12-19 9 1-10 1L6 20"
                stroke="#99511a"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="5"
              />
            </g>
          </g>
        </>
      ) : (
        <g transform="rotate(-12 110 75)">
          <rect
            x="52"
            y="21"
            width="109"
            height="110"
            rx="19"
            fill="#38856f"
            transform="rotate(24 106 76)"
          />
          <rect
            x="49"
            y="16"
            width="109"
            height="114"
            rx="19"
            fill="url(#mint-face)"
            stroke="#dcfff1"
            strokeWidth="2"
          />
          {[43, 72, 101].map((y) => (
            <g key={y}>
              <rect x="68" y={y - 8} width="16" height="16" rx="5" stroke="#2b846f" strokeWidth="3" />
              <path d={'M96 ' + y + 'h40'} stroke="#51a790" strokeWidth="6" strokeLinecap="round" />
            </g>
          ))}
          <g className="coin">
            <circle cx="150" cy="111" r="31" fill="#15463c" stroke="#74d9bc" strokeWidth="3" />
            <path
              d="m136 112 10 10 18-22"
              stroke="#a2f5d7"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      )}
      <path
        className="glints"
        d="M23 27q1 11 11 12-10 1-11 12-1-11-11-12 10-1 11-12M190 12q1 9 9 10-8 1-9 10-1-9-9-10 8-1 9-10"
        fill="currentColor"
      />
    </svg>
  );
}
