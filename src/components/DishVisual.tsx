import React, { useState } from 'react';
import { Utensils } from 'lucide-react';
import { IllustrationKey } from '../types';

interface DishVisualProps {
  image?: string;
  illustrationKey?: IllustrationKey;
  alt: string;
  className?: string;
}

const ARTWORK_PALETTES: Record<
  IllustrationKey,
  { bg: string; plate: string; accent: string; secondary: string; label: string }
> = {
  focaccia: {
    bg: 'from-[#EDE2D0] to-[#DFCEB3] dark:from-[#26231E] dark:to-[#1D1B17]',
    plate: '#D97745',
    accent: '#344D3B',
    secondary: '#F8F3EA',
    label: 'Hearth Baked',
  },
  octopus: {
    bg: 'from-[#E5DDD2] to-[#D4C7B7] dark:from-[#252220] dark:to-[#1B1917]',
    plate: '#2B2B2B',
    accent: '#D97745',
    secondary: '#EAB308',
    label: 'Ember Grilled',
  },
  risotto: {
    bg: 'from-[#ECE5D8] to-[#DDD2BE] dark:from-[#26241F] dark:to-[#1D1B17]',
    plate: '#F8F3EA',
    accent: '#8B5E3C',
    secondary: '#344D3B',
    label: 'Wild Harvest',
  },
  cauliflower: {
    bg: 'from-[#E8E2D5] to-[#D7CEBC] dark:from-[#242620] dark:to-[#1B1D18]',
    plate: '#344D3B',
    accent: '#D97745',
    secondary: '#F8F3EA',
    label: 'Rose Harissa',
  },
  truffle_pizza: {
    bg: 'from-[#282523] to-[#1A1817] dark:from-[#22201E] dark:to-[#151413]',
    plate: '#D97745',
    accent: '#991B1B',
    secondary: '#F8F3EA',
    label: '900°F Wood Oven',
  },
  crispy_chicken_burger: {
    bg: 'from-[#EAE0D2] to-[#DACBB5] dark:from-[#26221D] dark:to-[#1B1815]',
    plate: '#C25E2E',
    accent: '#344D3B',
    secondary: '#F8F3EA',
    label: 'Plant Crafted',
  },
  tiramisu: {
    bg: 'from-[#E6DDD0] to-[#D5C6B2] dark:from-[#24201C] dark:to-[#191613]',
    plate: '#4A3426',
    accent: '#D97745',
    secondary: '#F8F3EA',
    label: 'Single Origin',
  },
  lava_cake: {
    bg: 'from-[#272220] to-[#181514] dark:from-[#201C1A] dark:to-[#141110]',
    plate: '#3B2318',
    accent: '#D97745',
    secondary: '#F8F3EA',
    label: '72% Cacao',
  },
  citrus_spritz: {
    bg: 'from-[#F1E4D4] to-[#E6CDB3] dark:from-[#29211B] dark:to-[#1E1814]',
    plate: '#D97745',
    accent: '#344D3B',
    secondary: '#FFFFFF',
    label: 'Botanical Zero-Proof',
  },
  cold_brew: {
    bg: 'from-[#E4DFD8] to-[#CFC7BC] dark:from-[#222120] dark:to-[#171615]',
    plate: '#29201B',
    accent: '#344D3B',
    secondary: '#D97745',
    label: '18h Cold Extract',
  },
};

export const DishVisual: React.FC<DishVisualProps> = ({
  image,
  illustrationKey = 'focaccia',
  alt,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  if (image && !imgError) {
    return (
      <img
        src={image}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  const palette = ARTWORK_PALETTES[illustrationKey] || ARTWORK_PALETTES.focaccia;
  const isDarkCanvas = illustrationKey === 'truffle_pizza' || illustrationKey === 'lava_cake';

  return (
    <div
      className={`relative w-full h-full bg-gradient-to-br ${palette.bg} flex items-center justify-center overflow-hidden ${className}`}
      role="img"
      aria-label={alt}
    >
      <svg
        viewBox="0 0 320 240"
        className="w-full h-full max-w-[280px] max-h-[210px] drop-shadow-sm"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Tablecloth napkin line */}
        <path
          d="M36 196H284"
          stroke={isDarkCanvas ? 'rgba(248,243,234,0.14)' : 'rgba(23,23,23,0.12)'}
          strokeWidth="1.5"
          strokeDasharray="4 6"
        />

        {illustrationKey === 'citrus_spritz' || illustrationKey === 'cold_brew' ? (
          <>
            {/* Glass silhouette */}
            <path
              d="M122 54H198L188 168C187 180 176 188 160 188C144 188 133 180 132 168L122 54Z"
              fill={palette.secondary}
              fillOpacity="0.28"
              stroke={isDarkCanvas ? '#F8F3EA' : '#171717'}
              strokeWidth="2"
            />
            <path
              d="M126 88H194L186 166C185 176 175 182 160 182C145 182 135 176 134 166L126 88Z"
              fill={palette.plate}
              fillOpacity="0.86"
            />
            <circle cx="152" cy="120" r="11" fill={palette.secondary} fillOpacity="0.35" />
            <circle cx="171" cy="144" r="9" fill={palette.secondary} fillOpacity="0.3" />
            <path
              d="M174 40L158 112"
              stroke={palette.accent}
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="188" cy="64" r="14" stroke={palette.plate} strokeWidth="3" fill={palette.secondary} fillOpacity="0.5" />
          </>
        ) : illustrationKey === 'tiramisu' || illustrationKey === 'lava_cake' ? (
          <>
            {/* Dessert ceramic plate & layered pastry */}
            <ellipse
              cx="160"
              cy="158"
              rx="86"
              ry="24"
              fill={isDarkCanvas ? '#2B2725' : '#FFFFFF'}
              stroke={isDarkCanvas ? 'rgba(248,243,234,0.2)' : 'rgba(23,23,23,0.12)'}
              strokeWidth="2"
            />
            <rect x="106" y="102" width="108" height="48" rx="8" fill={palette.plate} />
            <path d="M106 118H214" stroke={palette.secondary} strokeWidth="6" />
            <path d="M106 132H214" stroke={palette.accent} strokeWidth="3" />
            <path
              d="M134 86C142 74 156 76 160 88C164 76 178 74 186 86"
              stroke={palette.accent}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="160" cy="96" r="6" fill={palette.accent} />
          </>
        ) : illustrationKey === 'truffle_pizza' ? (
          <>
            {/* Wood-fired pizza board */}
            <circle cx="160" cy="120" r="76" fill="#C97E49" />
            <circle cx="160" cy="120" r="64" fill="#B91C1C" />
            <circle cx="138" cy="100" r="13" fill="#F8F3EA" />
            <circle cx="180" cy="104" r="12" fill="#F8F3EA" />
            <circle cx="156" cy="144" r="14" fill="#F8F3EA" />
            <circle cx="185" cy="136" r="9" fill="#7F1D1D" />
            <circle cx="132" cy="134" r="8" fill="#7F1D1D" />
            <path d="M160 44V196M84 120H236" stroke="rgba(23,23,23,0.22)" strokeWidth="1.5" />
            <ellipse cx="162" cy="120" rx="7" ry="12" transform="rotate(32 162 120)" fill="#344D3B" />
          </>
        ) : (
          <>
            {/* Stoneware dinner plate composition */}
            <circle
              cx="160"
              cy="120"
              r="76"
              fill={isDarkCanvas ? '#272422' : '#FFFFFF'}
              stroke={isDarkCanvas ? 'rgba(248,243,234,0.16)' : 'rgba(23,23,23,0.1)'}
              strokeWidth="2"
            />
            <circle
              cx="160"
              cy="120"
              r="58"
              stroke={isDarkCanvas ? 'rgba(248,243,234,0.1)' : 'rgba(23,23,23,0.06)'}
              strokeWidth="1.5"
            />
            <ellipse cx="160" cy="122" rx="40" ry="28" fill={palette.plate} fillOpacity="0.9" />
            <circle cx="145" cy="112" r="11" fill={palette.accent} />
            <circle cx="176" cy="126" r="10" fill={palette.secondary} fillOpacity="0.85" />
            <path
              d="M148 134C158 122 174 114 188 106"
              stroke={palette.accent}
              strokeWidth="3.5"
              strokeLinecap="round"
            />
          </>
        )}
      </svg>

      {imgError && (
        <div className="absolute top-3 left-3 flex items-center gap-1.5 text-[11px] font-medium text-[#171717]/65 dark:text-[#F8F3EA]/70">
          <Utensils className="w-3.5 h-3.5" />
          <span>{palette.label}</span>
        </div>
      )}
    </div>
  );
};
