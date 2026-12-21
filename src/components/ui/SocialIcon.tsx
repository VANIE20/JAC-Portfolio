import { useId } from 'react';
import { FileText, Mail } from 'lucide-react';
import type { SocialChannelId } from '../../data/portfolio';

interface SocialIconProps {
  id: SocialChannelId;
  className?: string;
}

export function SocialIcon({ id, className = 'h-4 w-4' }: SocialIconProps) {
  const uniqueId = useId();
  const sharedClass = `${className} shrink-0`;

  switch (id) {
    case 'github':
      return (
        <svg
          viewBox="0 0 24 24"
          className={sharedClass}
          fill="none"
          aria-hidden="true"
        >
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.56 2.35 1.11 2.92.85.09-.66.35-1.11.63-1.37-2.22-.26-4.55-1.14-4.55-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.35 9.35 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.6.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z"
            className="fill-text-primary"
          />
        </svg>
      );

    case 'gmail':
      return (
        <svg
          viewBox="0 0 24 24"
          className={sharedClass}
          fill="none"
          aria-hidden="true"
        >
          {/* Official 4-color Gmail M mark */}
          <path
            d="M3.5 19.5h2.9v-7.1l-4-3v8.6c0 .83.67 1.5 1.5 1.5h-.4Z"
            fill="#4285F4"
          />
          <path
            d="M17.6 19.5h2.9c.83 0 1.5-.67 1.5-1.5V9.4l-4 3v7.1h-.4Z"
            fill="#34A853"
          />
          <path
            d="M17.6 6.2v6.2l4-3V7.3c0-1.85-2.12-2.9-3.6-1.78l-.4.68Z"
            fill="#FBBC04"
          />
          <path
            d="M6.4 12.4V6.2L12 10.4l5.6-4.2v6.2L12 16.6l-5.6-4.2Z"
            fill="#EA4335"
          />
          <path
            d="M2.4 7.3v2.1l4 3V6.2l-.4-.68C4.52 4.4 2.4 5.45 2.4 7.3Z"
            fill="#C5221F"
          />
        </svg>
      );

    case 'facebook':
      return (
        <svg
          viewBox="0 0 24 24"
          className={sharedClass}
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" fill="#1877F2" />
          <path
            d="M15.4 15.1 15.85 12h-2.9v-2c0-.85.42-1.68 1.75-1.68h1.35V5.7s-1.22-.2-2.4-.2c-2.45 0-4.05 1.48-4.05 4.18V12H7v3.1h2.6v6.75a10.2 10.2 0 0 0 3.35 0V15.1h2.45Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'instagram': {
      const gradId = `ig-grad-${uniqueId}`;
      return (
        <svg
          viewBox="0 0 24 24"
          className={sharedClass}
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id={gradId}
              x1="3"
              y1="21"
              x2="21"
              y2="3"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FEDA75" />
              <stop offset="28%" stopColor="#FA7E1E" />
              <stop offset="56%" stopColor="#D62976" />
              <stop offset="82%" stopColor="#962FBF" />
              <stop offset="100%" stopColor="#4F5BD5" />
            </linearGradient>
          </defs>
          <rect x="2" y="2" width="20" height="20" rx="5.5" fill={`url(#${gradId})`} />
          <rect
            x="6.2"
            y="6.2"
            width="11.6"
            height="11.6"
            rx="3.3"
            stroke="#FFFFFF"
            strokeWidth="1.75"
          />
          <circle cx="12" cy="12" r="2.8" stroke="#FFFFFF" strokeWidth="1.75" />
          <circle cx="15.5" cy="8.5" r="0.95" fill="#FFFFFF" />
        </svg>
      );
    }

    case 'telegram':
      return (
        <svg
          viewBox="0 0 24 24"
          className={sharedClass}
          fill="none"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="10" fill="#26A5E4" />
          <path
            d="M17.35 7.45c.44-.18.9.2.8.67l-1.72 8.22c-.1.48-.63.73-1.06.49l-2.62-1.45-1.35 1.3c-.28.27-.75.08-.75-.31v-1.98l5.02-4.56c.13-.11-.03-.29-.16-.2L9.3 13.56l-2.2-.7c-.48-.15-.5-.83-.03-1.01l10.28-4.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'linkedin':
      return (
        <svg
          viewBox="0 0 24 24"
          className={sharedClass}
          fill="none"
          aria-hidden="true"
        >
          <rect x="2" y="2" width="20" height="20" rx="4.2" fill="#0A66C2" />
          <path
            d="M8.1 10.1H5.6V18h2.5v-7.9Zm-1.25-4a1.45 1.45 0 1 0 0 2.9 1.45 1.45 0 0 0 0-2.9Zm11.55 7.36c0-2.42-1.3-3.55-3.02-3.55-1.4 0-2.02.77-2.36 1.3V10.1h-2.5c.03.7 0 7.9 0 7.9h2.5v-4.42c0-.24.02-.48.09-.66.2-.48.64-.98 1.38-.98.98 0 1.37.74 1.37 1.83V18h2.54v-4.54Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'email':
      return <Mail className={sharedClass} aria-hidden="true" />;
    case 'resume':
      return <FileText className={sharedClass} aria-hidden="true" />;
  }
}
