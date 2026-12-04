import { useId } from 'react';
import { SafeImage } from './SafeImage';

export function PleadingPenguin({ className = 'w-44 h-44' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
      {/* Ground shadow */}
      <ellipse cx="110" cy="198" rx="54" ry="10" fill="#EAD7D2" opacity="0.7" />
      {/* Little yellow feet */}
      <ellipse cx="86" cy="191" rx="14" ry="8" fill="#F6B84B" stroke="#4B3832" strokeWidth="3" />
      <ellipse cx="134" cy="191" rx="14" ry="8" fill="#F6B84B" stroke="#4B3832" strokeWidth="3" />
      {/* Outer taupe/brown plump body */}
      <path
        d="M110 28 C162 28 178 72 178 122 C178 174 150 192 110 192 C70 192 42 174 42 122 C42 72 58 28 110 28 Z"
        fill="#6A5344"
        stroke="#3E2E27"
        strokeWidth="4"
      />
      {/* Cream belly + face mask */}
      <path
        d="M110 46 C140 46 154 68 150 96 C158 112 162 134 156 156 C150 176 132 184 110 184 C88 184 70 176 64 156 C58 134 62 112 70 96 C66 68 80 46 110 46 Z"
        fill="#FFFBF5"
      />
      {/* Glossy pleading eyes */}
      <circle cx="88" cy="84" r="10.5" fill="#2B1F1B" />
      <circle cx="132" cy="84" r="10.5" fill="#2B1F1B" />
      <circle cx="84.5" cy="80.5" r="3.8" fill="#FFFFFF" />
      <circle cx="91" cy="87" r="1.8" fill="#FFFFFF" />
      <circle cx="128.5" cy="80.5" r="3.8" fill="#FFFFFF" />
      <circle cx="135" cy="87" r="1.8" fill="#FFFFFF" />
      {/* Shy raised eyebrows */}
      <path d="M77 69 Q86 64 95 69" fill="none" stroke="#3E2E27" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M125 69 Q134 64 143 69" fill="none" stroke="#3E2E27" strokeWidth="2.8" strokeLinecap="round" />
      {/* Rosy blush cheeks */}
      <ellipse cx="73" cy="98" rx="9" ry="5.5" fill="#F8A8B8" opacity="0.85" />
      <ellipse cx="147" cy="98" rx="9" ry="5.5" fill="#F8A8B8" opacity="0.85" />
      {/* Tiny beak */}
      <path d="M103 91 Q110 99 117 91 Q110 86 103 91 Z" fill="#F6A640" stroke="#3E2E27" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Flippers pressed shyly together */}
      <path
        d="M52 118 C64 106 94 114 105 130 C96 142 68 144 52 132 Z"
        fill="#6A5344"
        stroke="#3E2E27"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      <path
        d="M168 118 C156 106 126 114 115 130 C124 142 152 144 168 132 Z"
        fill="#6A5344"
        stroke="#3E2E27"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Tiny floating sparkles */}
      <path d="M35 55 L38 47 L41 55 L49 58 L41 61 L38 69 L35 61 L27 58 Z" fill="#F4A8B8" />
      <path d="M180 48 L182 42 L184 48 L190 50 L184 52 L182 58 L180 52 L174 50 Z" fill="#F6B84B" />
    </svg>
  );
}

export function CryingPenguin({ className = 'w-44 h-44' }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
      <ellipse cx="110" cy="196" rx="54" ry="10" fill="#EAD7D2" opacity="0.7" />
      <ellipse cx="86" cy="189" rx="14" ry="8" fill="#F6B84B" stroke="#4B3832" strokeWidth="3" />
      <ellipse cx="134" cy="189" rx="14" ry="8" fill="#F6B84B" stroke="#4B3832" strokeWidth="3" />
      {/* Sulking hunched penguin body */}
      <path
        d="M110 34 C160 34 176 76 176 124 C176 172 148 190 110 190 C72 190 44 172 44 124 C44 76 60 34 110 34 Z"
        fill="#6A5344"
        stroke="#3E2E27"
        strokeWidth="4"
      />
      <path
        d="M110 54 C140 54 152 74 148 100 C156 116 158 136 152 156 C146 174 130 182 110 182 C90 182 74 174 68 156 C62 136 64 116 72 100 C68 74 80 54 110 54 Z"
        fill="#FFFBF5"
      />
      {/* Crying squeezed eyes */}
      <path d="M77 86 Q87 78 97 86" fill="none" stroke="#2B1F1B" strokeWidth="3.8" strokeLinecap="round" />
      <path d="M123 86 Q133 78 143 86" fill="none" stroke="#2B1F1B" strokeWidth="3.8" strokeLinecap="round" />
      {/* Waterfall teardrops */}
      <path d="M80 90 C72 106 72 126 78 138 C84 126 86 106 80 90 Z" fill="#8CD4F5" stroke="#5EA9D6" strokeWidth="1.5" />
      <path d="M140 90 C148 106 148 126 142 138 C136 126 134 106 140 90 Z" fill="#8CD4F5" stroke="#5EA9D6" strokeWidth="1.5" />
      {/* Blush + wobbly sad frown */}
      <ellipse cx="70" cy="100" rx="8" ry="5" fill="#F8A8B8" opacity="0.85" />
      <ellipse cx="150" cy="100" rx="8" ry="5" fill="#F8A8B8" opacity="0.85" />
      <path d="M101 102 Q110 92 119 102" fill="none" stroke="#3E2E27" strokeWidth="3" strokeLinecap="round" />
      {/* Flippers covering face dramatically */}
      <ellipse cx="62" cy="126" rx="16" ry="26" transform="rotate(24 62 126)" fill="#6A5344" stroke="#3E2E27" strokeWidth="3.5" />
      <ellipse cx="158" cy="126" rx="16" ry="26" transform="rotate(-24 158 126)" fill="#6A5344" stroke="#3E2E27" strokeWidth="3.5" />
      {/* Dramatic teardrop splashes */}
      <circle cx="34" cy="78" r="4" fill="#8CD4F5" />
      <circle cx="186" cy="78" r="4" fill="#8CD4F5" />
      <circle cx="28" cy="96" r="2.8" fill="#8CD4F5" />
      <circle cx="192" cy="96" r="2.8" fill="#8CD4F5" />
    </svg>
  );
}

export function GiftPenguin({
  bowColor = '#E97288',
  boxColor = '#F7C6CF',
  opened = false,
  variant = 0,
  className = 'w-40 h-44',
}: {
  bowColor?: string;
  boxColor?: string;
  opened?: boolean;
  variant?: number;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 210 230" className={className} aria-hidden="true">
      <ellipse cx="105" cy="212" rx="52" ry="9" fill="#EAD7D2" opacity="0.65" />
      <ellipse cx="82" cy="205" rx="13" ry="7.5" fill="#F6B84B" stroke="#3E2E27" strokeWidth="3" />
      <ellipse cx="128" cy="205" rx="13" ry="7.5" fill="#F6B84B" stroke="#3E2E27" strokeWidth="3" />
      {/* Penguin silhouette */}
      <path
        d="M105 32 C154 32 169 76 169 128 C169 182 143 204 105 204 C67 204 41 182 41 128 C41 76 56 32 105 32 Z"
        fill="#59443A"
        stroke="#3E2E27"
        strokeWidth="4"
      />
      <path
        d="M105 52 C134 52 146 72 143 96 C151 114 153 138 147 166 C141 186 124 195 105 195 C86 195 69 186 63 166 C57 138 59 114 67 96 C64 72 76 52 105 52 Z"
        fill="#FFFBF5"
      />
      {/* Eyes - slightly varied expressions */}
      {variant === 1 ? (
        <>
          <path d="M76 85 Q84 77 92 85" fill="none" stroke="#2B1F1B" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M118 85 Q126 77 134 85" fill="none" stroke="#2B1F1B" strokeWidth="3.5" strokeLinecap="round" />
        </>
      ) : variant === 2 ? (
        <>
          <circle cx="84" cy="84" r="8.5" fill="#2B1F1B" />
          <circle cx="81" cy="81" r="3" fill="#FFF" />
          <path d="M118 85 Q126 77 134 85" fill="none" stroke="#2B1F1B" strokeWidth="3.5" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="84" cy="84" r="8.5" fill="#2B1F1B" />
          <circle cx="81" cy="81" r="3" fill="#FFF" />
          <circle cx="126" cy="84" r="8.5" fill="#2B1F1B" />
          <circle cx="123" cy="81" r="3" fill="#FFF" />
        </>
      )}
      <ellipse cx="70" cy="95" rx="8" ry="5" fill="#F8A8B8" opacity="0.85" />
      <ellipse cx="140" cy="95" rx="8" ry="5" fill="#F8A8B8" opacity="0.85" />
      <path d="M98 90 Q105 97 112 90 Q105 85 98 90 Z" fill="#F6A640" stroke="#3E2E27" strokeWidth="2.5" />

      {/* Pink wrapped gift box */}
      <rect x="65" y="114" width="80" height="62" rx="10" fill={boxColor} stroke="#3E2E27" strokeWidth="3.5" />
      <rect x="61" y="108" width="88" height="16" rx="6" fill={boxColor} stroke="#3E2E27" strokeWidth="3.5" />
      {/* Vertical ribbon */}
      <rect x="98" y="108" width="14" height="68" fill={bowColor} stroke="#3E2E27" strokeWidth="2.5" />
      {/* Ribbon bow */}
      <path
        d="M105 108 C92 92 75 95 82 108 C88 112 99 109 105 108 Z"
        fill={bowColor}
        stroke="#3E2E27"
        strokeWidth="2.5"
      />
      <path
        d="M105 108 C118 92 135 95 128 108 C122 112 111 109 105 108 Z"
        fill={bowColor}
        stroke="#3E2E27"
        strokeWidth="2.5"
      />
      <circle cx="105" cy="108" r="5" fill={bowColor} stroke="#3E2E27" strokeWidth="2.5" />

      {/* Little paws holding the gift box */}
      <ellipse cx="63" cy="140" rx="11" ry="15" transform="rotate(-12 63 140)" fill="#59443A" stroke="#3E2E27" strokeWidth="3" />
      <ellipse cx="147" cy="140" rx="11" ry="15" transform="rotate(12 147 140)" fill="#59443A" stroke="#3E2E27" strokeWidth="3" />

      {opened && (
        <g>
          <path d="M27 42 L30 34 L33 42 L41 45 L33 48 L30 56 L27 48 L19 45 Z" fill="#F6B84B" />
          <path d="M178 46 L180 40 L182 46 L188 48 L182 50 L180 56 L178 50 L172 48 Z" fill="#E65336" />
        </g>
      )}
    </svg>
  );
}

export function PartyCakePenguin({
  candleLit,
  className = 'w-60 h-60',
}: {
  candleLit: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 260 250" className={className} aria-hidden="true">
      <ellipse cx="118" cy="232" rx="64" ry="10" fill="#EAD7D2" opacity="0.7" />
      {/* Party hat */}
      <polygon points="118,16 92,62 144,62" fill="#8CC5E3" stroke="#3E2E27" strokeWidth="3.5" strokeLinejoin="round" />
      <line x1="104" y1="44" x2="132" y2="44" stroke="#FFF" strokeWidth="3" />
      <line x1="98" y1="54" x2="138" y2="54" stroke="#F8D86B" strokeWidth="3" />
      <circle cx="118" cy="14" r="7" fill="#F8A8B8" stroke="#3E2E27" strokeWidth="2.5" />

      {/* Penguin body */}
      <path
        d="M118 52 C170 52 186 94 186 144 C186 196 158 224 118 224 C78 224 50 196 50 144 C50 94 66 52 118 52 Z"
        fill="#705A4E"
        stroke="#3E2E27"
        strokeWidth="4"
      />
      <path
        d="M118 72 C148 72 162 94 159 120 C166 138 168 162 161 186 C155 206 138 215 118 215 C98 215 81 206 75 186 C68 162 70 138 77 120 C74 94 88 72 118 72 Z"
        fill="#FFFBF5"
      />
      {/* Joyful closed happy eyes */}
      <path d="M84 106 Q93 96 102 106" fill="none" stroke="#2B1F1B" strokeWidth="3.8" strokeLinecap="round" />
      <path d="M134 106 Q143 96 152 106" fill="none" stroke="#2B1F1B" strokeWidth="3.8" strokeLinecap="round" />
      <ellipse cx="78" cy="118" rx="9" ry="5.5" fill="#F8A8B8" opacity="0.88" />
      <ellipse cx="158" cy="118" rx="9" ry="5.5" fill="#F8A8B8" opacity="0.88" />
      <path d="M111 114 Q118 122 125 114 Q118 109 111 114 Z" fill="#F6A640" stroke="#3E2E27" strokeWidth="2.5" />
      {/* Tiny bow tie */}
      <polygon points="118,136 108,131 108,141" fill="#F8A8B8" stroke="#3E2E27" strokeWidth="2" />
      <polygon points="118,136 128,131 128,141" fill="#F8A8B8" stroke="#3E2E27" strokeWidth="2" />

      {/* Left flipper cheering */}
      <ellipse cx="52" cy="146" rx="13" ry="20" transform="rotate(-35 52 146)" fill="#705A4E" stroke="#3E2E27" strokeWidth="3.5" />

      {/* Cake held in right flipper */}
      <g transform="translate(154, 114)">
        {/* Plate */}
        <ellipse cx="42" cy="64" rx="40" ry="10" fill="#FFF" stroke="#3E2E27" strokeWidth="3" />
        {/* Cake sponge */}
        <rect x="12" y="28" width="60" height="34" rx="6" fill="#A9DEF9" stroke="#3E2E27" strokeWidth="3" />
        {/* Dripping frosting */}
        <path
          d="M12 30 Q22 42 32 32 Q42 42 52 32 Q62 42 72 30 L72 24 C72 20 68 18 64 18 L20 18 C16 18 12 20 12 24 Z"
          fill="#F9B8C8"
          stroke="#3E2E27"
          strokeWidth="3"
        />
        {/* Candle */}
        <rect x="38" y="-2" width="8" height="22" rx="2" fill="#FFF4B8" stroke="#3E2E27" strokeWidth="2.5" />
        <line x1="42" y1="-2" x2="42" y2="-8" stroke="#3E2E27" strokeWidth="2.5" strokeLinecap="round" />
        {/* Flame or Smoke puff */}
        {candleLit ? (
          <g className="animate-flame">
            <path
              d="M42 -26 C49 -18 50 -10 42 -8 C34 -10 35 -18 42 -26 Z"
              fill="#FF8C2E"
            />
            <path
              d="M42 -20 C45 -15 45 -11 42 -10 C39 -11 39 -15 42 -20 Z"
              fill="#FFE477"
            />
          </g>
        ) : (
          <g opacity="0.65">
            <path d="M40 -12 Q35 -20 43 -26 Q49 -31 44 -38" fill="none" stroke="#9C8F8B" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="46" cy="-42" r="2.5" fill="#9C8F8B" />
          </g>
        )}
      </g>
      {/* Right flipper supporting cake */}
      <ellipse cx="166" cy="176" rx="14" ry="12" fill="#705A4E" stroke="#3E2E27" strokeWidth="3.5" />
    </svg>
  );
}

export function KawaiiChickSticker({ className = 'w-16 h-16' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <polygon points="50,6 38,30 62,30" fill="#8CC5E3" stroke="#5A463B" strokeWidth="2.5" />
      <circle cx="50" cy="6" r="4" fill="#F8A8B8" />
      <circle cx="50" cy="58" r="28" fill="#FDE07B" stroke="#8F7334" strokeWidth="2.5" />
      <circle cx="40" cy="54" r="3" fill="#3E2E27" />
      <circle cx="60" cy="54" r="3" fill="#3E2E27" />
      <ellipse cx="33" cy="60" rx="5" ry="3" fill="#F8A8B8" />
      <ellipse cx="67" cy="60" rx="5" ry="3" fill="#F8A8B8" />
      <polygon points="50,62 45,56 55,56" fill="#F69B38" />
    </svg>
  );
}

export function CuteBunnySticker({ className = 'w-20 h-24' }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 120" className={className} aria-hidden="true">
      <ellipse cx="36" cy="30" rx="10" ry="26" fill="#FFFDFB" stroke="#3E2E27" strokeWidth="3" />
      <ellipse cx="36" cy="32" rx="5" ry="16" fill="#F9C6D0" />
      <ellipse cx="64" cy="30" rx="10" ry="26" fill="#FFFDFB" stroke="#3E2E27" strokeWidth="3" />
      <ellipse cx="64" cy="32" rx="5" ry="16" fill="#F9C6D0" />
      <path d="M22 76 C22 50 78 50 78 76 L78 112 L22 112 Z" fill="#FFFDFB" stroke="#3E2E27" strokeWidth="3" />
      <circle cx="38" cy="74" r="3.5" fill="#2B1F1B" />
      <circle cx="62" cy="74" r="3.5" fill="#2B1F1B" />
      <ellipse cx="30" cy="82" rx="5.5" ry="3.5" fill="#F8A8B8" />
      <ellipse cx="70" cy="82" rx="5.5" ry="3.5" fill="#F8A8B8" />
      <path d="M46 80 Q50 85 54 80" fill="none" stroke="#3E2E27" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export function VirtualHugBuddy({
  isSqueezing = false,
  className = 'w-52 h-44',
}: {
  isSqueezing?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center overflow-hidden rounded-3xl ${className} ${isSqueezing ? 'animate-hug-squeeze' : ''}`}
    >
      <img
        src="/assets/virtual-hug.gif"
        alt="Cute animated bears hugging each other"
        className="h-full w-full object-contain mix-blend-multiply"
        loading="eager"
      />
    </div>
  );
}

export function KawaiiCameraIcon({ className = 'w-11 h-11' }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 68" className={className} aria-hidden="true">
      <rect x="6" y="16" width="68" height="44" rx="12" fill="#E8F4FA" stroke="#3E2E27" strokeWidth="3.5" />
      <path d="M24 16 L30 8 L50 8 L56 16 Z" fill="#FFF3B8" stroke="#3E2E27" strokeWidth="3.5" strokeLinejoin="round" />
      <circle cx="40" cy="38" r="15" fill="#FFFFFF" stroke="#3E2E27" strokeWidth="3.5" />
      <path
        d="M40 46 C34 41 31 37 31 33.5 C31 30.8 33.2 29 35.8 29 C37.6 29 39.2 30.1 40 31.6 C40.8 30.1 42.4 29 44.2 29 C46.8 29 49 30.8 49 33.5 C49 37 46 41 40 46 Z"
        fill="#F06A84"
      />
      <circle cx="62" cy="26" r="4" fill="#F6A640" stroke="#3E2E27" strokeWidth="2" />
    </svg>
  );
}

export function ScrapbookCookieButton({
  label = 'CLICK ME',
  onClick,
  ariaLabel,
}: {
  label?: string;
  onClick: () => void;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel || label}
      className="group relative inline-flex min-h-[48px] min-w-[48px] items-center justify-center rounded-full bg-[#EAD2BF] px-4 py-2.5 text-xs font-bold tracking-wide text-[#5C3A2E] shadow-[0_4px_0_#C9A68E] transition hover:-translate-y-0.5 hover:bg-[#F1DEC9] active:translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E65336]"
    >
      <span className="font-kawaii uppercase">{label}</span>
    </button>
  );
}

export function HeartPhotoFrame({
  src,
  alt,
  focalPosition = 'object-[50%_20%]',
  className = 'w-44 h-40',
  onClick,
  label,
}: {
  src: string;
  alt: string;
  focalPosition?: string;
  className?: string;
  onClick?: () => void;
  label?: string;
}) {
  const clipId = useId().replace(/:/g, '');
  const content = (
    <div className="relative flex flex-col items-center">
      <svg viewBox="0 0 1 1" className="pointer-events-none absolute h-0 w-0" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d="M 0.5 0.94 C 0.18 0.72, 0.03 0.51, 0.03 0.29 C 0.03 0.12, 0.16 0.02, 0.31 0.02 C 0.41 0.02, 0.47 0.08, 0.5 0.16 C 0.53 0.08, 0.59 0.02, 0.69 0.02 C 0.84 0.02, 0.97 0.12, 0.97 0.29 C 0.97 0.51, 0.82 0.72, 0.5 0.94 Z" />
          </clipPath>
        </defs>
      </svg>
      <div
        className={`overflow-hidden bg-[#F9DCE1] shadow-md transition-transform duration-200 group-hover:scale-[1.03] ${className}`}
        style={{ clipPath: `url(#${clipId})` }}
      >
        <SafeImage
          src={src}
          alt={alt}
          loading="eager"
          className={`h-full w-full object-cover ${focalPosition}`}
        />
      </div>
      {label && (
        <span className="font-handwriting mt-2 block text-center text-base leading-snug font-bold text-[#7C3931]">
          {label}
        </span>
      )}
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="group inline-flex flex-col items-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E65336]"
        aria-label={`View photo: ${alt}`}
      >
        {content}
      </button>
    );
  }

  return content;
}
