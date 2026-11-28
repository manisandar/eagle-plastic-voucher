import React from 'react';

interface EagleLogoProps {
  className?: string;
}

/**
 * Crisp vector SVG recreation of the Eagle Plastic Co., Ltd logo
 * (white E A L E + red hand-fan with transparent G cutout + PLASTIC CO.LTD).
 */
export const EagleLogo: React.FC<EagleLogoProps> = ({ className = 'h-20 w-auto' }) => {
  return (
    <svg
      viewBox="0 0 720 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Eagle Plastic Co.Ltd"
    >
      <defs>
        <mask id="eagle-fan-g-mask">
          <rect width="720" height="260" fill="white" />
          {/* Transparent G cutout inside the red fan */}
          <text
            x="355"
            y="148"
            textAnchor="middle"
            fill="black"
            fontFamily="Inter, Arial, Helvetica, sans-serif"
            fontWeight="800"
            fontSize="118"
          >
            G
          </text>
          {/* Small hole at tip of fan handle */}
          <circle cx="299" cy="227" r="4.5" fill="black" />
        </mask>
      </defs>

      {/* Left letters: E A */}
      <text
        x="116"
        y="152"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, Helvetica, sans-serif"
        fontWeight="900"
        fontSize="106"
        letterSpacing="6"
      >
        E
      </text>
      <text
        x="212"
        y="152"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, Helvetica, sans-serif"
        fontWeight="900"
        fontSize="106"
        letterSpacing="6"
      >
        A
      </text>

      {/* Center Red Hand-Fan with G cutout */}
      <g mask="url(#eagle-fan-g-mask)">
        {/* Fan body (organic rounded leaf/fan silhouette) */}
        <path
          d="M358 32 C406 32, 434 68, 430 118 C426 168, 386 196, 344 192 C310 189, 282 158, 282 118 C282 72, 314 32, 358 32 Z"
          fill="#DC0A0A"
        />
        {/* Fan handle */}
        <path
          d="M326 176 L293 224 C290 229, 293 236, 299 237 C305 238, 309 233, 312 228 L342 184 Z"
          fill="#DC0A0A"
        />
        {/* Rounded handle tip */}
        <circle cx="299" cy="227" r="10.5" fill="#DC0A0A" />
      </g>

      {/* Right letters: L E */}
      <text
        x="484"
        y="152"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, Helvetica, sans-serif"
        fontWeight="900"
        fontSize="106"
        letterSpacing="6"
      >
        L
      </text>
      <text
        x="576"
        y="152"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, Helvetica, sans-serif"
        fontWeight="900"
        fontSize="106"
        letterSpacing="6"
      >
        E
      </text>

      {/* Registered Trademark ® */}
      <g transform="translate(612, 36)">
        <circle cx="16" cy="16" r="14" stroke="#FFFFFF" strokeWidth="3" fill="none" />
        <text
          x="16"
          y="22"
          textAnchor="middle"
          fill="#FFFFFF"
          fontFamily="Inter, Arial, Helvetica, sans-serif"
          fontWeight="800"
          fontSize="18"
        >
          R
        </text>
      </g>

      {/* PLASTIC CO.LTD */}
      <text
        x="530"
        y="186"
        textAnchor="middle"
        fill="#FFFFFF"
        fontFamily="Inter, Arial, Helvetica, sans-serif"
        fontWeight="800"
        fontSize="24"
        letterSpacing="1.5"
      >
        PLASTIC CO.LTD
      </text>
    </svg>
  );
};
