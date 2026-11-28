/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface BrandMarkProps {
  className?: string;
  size?: number;
}

/**
 * Custom architectural emblem for Raman Cafe:
 * Minimalist Ethiopian clay Jebena vessel framed by a highland sun arc.
 */
export default function BrandMark({ className = '', size = 32 }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* Outer sculpted arch / highland sun halo */}
      <circle
        cx="20"
        cy="20"
        r="18"
        stroke="currentColor"
        strokeOpacity="0.22"
        strokeWidth="1.25"
      />
      {/* Rising highland horizon arc */}
      <path
        d="M9.5 29.5C12.3 27.6 16 26.5 20 26.5C24 26.5 27.7 27.6 30.5 29.5"
        stroke="#E0A94F"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Sculpted Jebena vessel body */}
      <path
        d="M17.5 11H22.5L21.5 16.2C24.4 17.1 26.5 19.7 26.5 22.8C26.5 26.4 23.6 29.2 20 29.2C16.4 29.2 13.5 26.4 13.5 22.8C13.5 19.7 15.6 17.1 18.5 16.2L17.5 11Z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Jebena slender spout */}
      <path
        d="M25.4 20.5C27.2 19.4 28.6 17.8 29.5 15.8"
        stroke="#E0A94F"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Jebena graceful handle */}
      <path
        d="M14.4 20.8C12.2 20.4 11.4 18.4 12.6 16.8C13.5 15.6 15.4 15.4 17.2 16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {/* Subtle rising coffee aroma curve */}
      <path
        d="M20 7.5C20 8.5 20.8 8.9 20.8 9.7"
        stroke="#E0A94F"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}
