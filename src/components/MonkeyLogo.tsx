import React from 'react';

interface MonkeyLogoProps {
  size?: number;
  className?: string;
}

export const MonkeyLogo: React.FC<MonkeyLogoProps> = ({ size = 26, className = '' }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Ears */}
      <circle cx="4.3" cy="11.5" r="2.8" fill="currentColor" />
      <circle cx="19.7" cy="11.5" r="2.8" fill="currentColor" />
      <circle cx="4.3" cy="11.5" r="1.25" fill="var(--bg)" fillOpacity="0.6" />
      <circle cx="19.7" cy="11.5" r="1.25" fill="var(--bg)" fillOpacity="0.6" />

      {/* Head silhouette */}
      <path
        d="M12 4.2C8.1 4.2 5.2 6.9 5.2 10.6C5.2 12 5.6 13.1 6.1 13.9C5.7 14.7 5.5 15.5 5.5 16.3C5.5 18.9 8.4 20.5 12 20.5C15.6 20.5 18.5 18.9 18.5 16.3C18.5 15.5 18.3 14.7 17.9 13.9C18.4 13.1 18.8 12 18.8 10.6C18.8 6.9 15.9 4.2 12 4.2Z"
        fill="currentColor"
      />

      {/* Inner face mask */}
      <path
        d="M12 9.4C11.1 7.9 9.5 7.4 8.2 8.2C6.9 9.0 6.7 10.8 7.4 12.1C6.8 13.1 6.7 14.4 7.1 15.6C7.7 17.5 9.6 18.6 12 18.6C14.4 18.6 16.3 17.5 16.9 15.6C17.3 14.4 17.2 13.1 16.6 12.1C17.3 10.8 17.1 9.0 15.8 8.2C14.5 7.4 12.9 7.9 12 9.4Z"
        fill="var(--bg)"
      />

      {/* Eyes */}
      <circle cx="9.6" cy="11" r="1.2" fill="currentColor" />
      <circle cx="14.4" cy="11" r="1.2" fill="currentColor" />

      {/* Nostrils */}
      <circle cx="11.1" cy="13.3" r="0.55" fill="currentColor" />
      <circle cx="12.9" cy="13.3" r="0.55" fill="currentColor" />

      {/* Smile */}
      <path
        d="M9.7 15.1C10.35 16.0 11.15 16.4 12 16.4C12.85 16.4 13.65 16.0 14.3 15.1"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
    </svg>
  );
};
