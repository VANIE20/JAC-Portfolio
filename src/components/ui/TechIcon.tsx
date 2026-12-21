import type { TechIconKey } from '../../data/portfolio';

interface TechIconProps {
  name: TechIconKey;
  className?: string;
}

export function TechIcon({ name, className = 'h-[22px] w-[22px]' }: TechIconProps) {
  const shared = {
    viewBox: '0 0 24 24',
    fill: 'none',
    xmlns: 'http://www.w3.org/2000/svg',
    className: `${className} shrink-0`,
    'aria-hidden': true as const,
  };

  switch (name) {
    case 'react':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="2.1" fill="#0EA5E9" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.7" stroke="#0EA5E9" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.7"
            stroke="#0EA5E9"
            strokeWidth="1.5"
            transform="rotate(60 12 12)"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.7"
            stroke="#0EA5E9"
            strokeWidth="1.5"
            transform="rotate(120 12 12)"
          />
        </svg>
      );

    case 'typescript':
      return (
        <svg {...shared}>
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
          <path
            d="M6.5 11.2h5.2v1.6H9.9v5.7H8.2v-5.7H6.5v-1.6Zm6.6 5.4c.5.35 1.2.6 1.9.6.85 0 1.35-.32 1.35-.86 0-.5-.35-.77-1.35-1.14-1.35-.5-2.1-1.15-2.1-2.28 0-1.3 1.07-2.2 2.72-2.2.82 0 1.5.2 1.98.48l-.45 1.45c-.38-.22-.92-.42-1.5-.42-.78 0-1.16.34-1.16.76 0 .48.4.72 1.44 1.12 1.4.52 2.04 1.18 2.04 2.33 0 1.35-1.03 2.35-2.96 2.35-.9 0-1.78-.24-2.32-.6l.41-1.59Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'javascript':
      return (
        <svg {...shared}>
          <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F1E05A" />
          <path
            d="M11.2 11.2v5.3c0 1.85-.95 2.75-2.55 2.75-.75 0-1.4-.18-1.9-.52l.48-1.4c.32.22.72.37 1.12.37.65 0 1.05-.34 1.05-1.25v-5.25h1.8Zm2.2 5.45c.5.35 1.18.6 1.88.6.82 0 1.32-.32 1.32-.85 0-.48-.34-.76-1.3-1.12-1.32-.5-2.06-1.15-2.06-2.26 0-1.28 1.04-2.16 2.66-2.16.8 0 1.45.2 1.92.46l-.44 1.42c-.36-.2-.88-.4-1.46-.4-.74 0-1.12.33-1.12.74 0 .48.38.72 1.4 1.12 1.38.52 2.02 1.16 2.02 2.3 0 1.32-1 2.32-2.9 2.32-.88 0-1.74-.24-2.26-.6l.34-1.57Z"
            fill="#1A1A1A"
          />
        </svg>
      );

    case 'nextjs':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="10" className="fill-text-primary" />
          <path
            d="M8.5 16.5V7.8l8.6 11.2M15.4 7.8v5.5"
            className="stroke-text-inverse"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'tailwind':
      return (
        <svg {...shared}>
          <path
            d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.65 14.47 6.5 12 6.5ZM7 12.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.12 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.65 9.47 12.5 7 12.5Z"
            fill="#06B6D4"
          />
        </svg>
      );

    case 'vite':
      return (
        <svg {...shared}>
          <path d="M21.2 4.6 12.4 20.8a.5.5 0 0 1-.88 0L2.8 4.6a.5.5 0 0 1 .53-.73l8.67 1.55 8.67-1.55a.5.5 0 0 1 .53.73Z" fill="#646CFF" />
          <path d="M16.2 2.5 9.8 3.7a.35.35 0 0 0-.28.32l-.4 6.6a.35.35 0 0 0 .44.36l1.8-.42a.35.35 0 0 1 .42.42l-.55 2.7a.35.35 0 0 0 .46.4l1.1-.34a.35.35 0 0 1 .45.4l-.84 4.1c-.05.26.29.4.44.18l.1-.15 5.4-10.7a.35.35 0 0 0-.38-.5l-1.86.36a.35.35 0 0 1-.4-.44l1.2-4.18a.35.35 0 0 0-.4-.44Z" fill="#FFCA28" />
        </svg>
      );

    case 'html5':
      return (
        <svg {...shared}>
          <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#E34F26" />
          <path d="M12 4.6v15.2l5.2-1.5L18.4 4.6H12Z" fill="#EF652A" />
          <path
            d="M7.5 7.5h9l-.25 2.2H9.9l.2 2.1h5.9l-.5 5.2-3.5 1-3.5-1-.22-2.5h2.15l.12 1.25 1.45.4 1.45-.4.18-1.95H8.1L7.5 7.5Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'css3':
      return (
        <svg {...shared}>
          <path d="M4 3h16l-1.5 16.5L12 21.5l-6.5-2L4 3Z" fill="#1572B6" />
          <path d="M12 4.6v15.2l5.2-1.5L18.4 4.6H12Z" fill="#33A9DC" />
          <path
            d="M7.6 7.5h8.8l-.25 2.2h-4.6l-.15 1.8h4.5l-.5 5.3-3.4 1-3.4-1-.22-2.4h2.1l.12 1.15 1.4.4 1.4-.4.18-2.05H8.15l.2-2.1h4.9l.15-1.7H7.4l.2-2.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'bootstrap':
      return (
        <svg {...shared}>
          <rect x="2.5" y="3" width="19" height="18" rx="4.5" fill="#7952B3" />
          <path
            d="M8.8 7.5h3.7c1.65 0 2.75.85 2.75 2.15 0 .92-.55 1.62-1.42 1.88v.08c1.12.22 1.87 1.02 1.87 2.14 0 1.55-1.22 2.55-3.1 2.55H8.8V7.5Zm1.9 3.6h1.55c.8 0 1.28-.38 1.28-1.02 0-.62-.46-.98-1.25-.98H10.7v2Zm0 3.7h1.7c.9 0 1.42-.4 1.42-1.12 0-.7-.52-1.1-1.45-1.1H10.7v2.22Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'nodejs':
      return (
        <svg {...shared}>
          <path
            d="M12 2.5 20 7.1v9.8L12 21.5 4 16.9V7.1L12 2.5Z"
            fill="#339933"
          />
          <path
            d="M9.4 15.2V8.8l5.2 6.4V8.8"
            stroke="#FFFFFF"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'express':
      return (
        <svg {...shared}>
          <rect
            x="2.5"
            y="4"
            width="19"
            height="16"
            rx="3.5"
            className="stroke-text-primary"
            strokeWidth="1.5"
          />
          <path
            d="M6.5 12h4.2c0-1.6-.9-2.6-2.1-2.6-1.35 0-2.2 1.1-2.2 2.6s.9 2.6 2.35 2.6c.8 0 1.4-.28 1.8-.72M13.2 9.5l4.2 5M17.4 9.5l-4.2 5"
            className="stroke-text-primary"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'php':
      return (
        <svg {...shared}>
          <ellipse cx="12" cy="12" rx="10" ry="6.2" fill="#777BB4" />
          <path
            d="M6.2 14.3 7.1 9.8h1.8c.9 0 1.4.45 1.25 1.35-.15.9-.8 1.4-1.7 1.4h-.9l-.35 1.75H6.2Zm4.7 0 .9-4.5h1.05l-.32 1.6h1.1c.82 0 1.22.42 1.08 1.15l-.35 1.75h-1.05l.32-1.55c.07-.35-.08-.5-.42-.5h-.85l-.41 2.05H10.9Zm4.5 0 .9-4.5h1.8c.9 0 1.4.45 1.25 1.35-.15.9-.8 1.4-1.7 1.4h-.9l-.35 1.75H15.4Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'laravel':
      return (
        <svg {...shared}>
          <path
            d="M4 6.5 8 4.2l4 2.3v6.8l4-2.3 4 2.3v4.4L12 22l-8-4.5V6.5Z"
            stroke="#FF2D20"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M4 6.5 8 8.8l4-2.3M8 8.8v6.8l4 2.3 4-2.3v-4.6M12 13.3l4 2.3"
            stroke="#FF2D20"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'python':
      return (
        <svg {...shared}>
          <path
            d="M11.9 3c-3.1 0-2.9 1.35-2.9 1.35V6.8h3v.8H7.2S4.5 7.3 4.5 11.4c0 4.1 2.35 3.95 2.35 3.95h1.4v-1.95s-.08-2.35 2.3-2.35h3.95s2.2.04 2.2-2.15V5.3S17.05 3 11.9 3Zm-1.55 1.4a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 21c3.1 0 2.9-1.35 2.9-1.35V17.2h-3v-.8h4.8s2.7.3 2.7-3.8c0-4.1-2.35-3.95-2.35-3.95h-1.4v1.95s.08 2.35-2.3 2.35H9.5s-2.2-.04-2.2 2.15v3.6S6.95 21 12.1 21Zm1.55-1.4a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'csharp':
      return (
        <svg {...shared}>
          <path
            d="M12 2.2 20.5 7.1v9.8L12 21.8 3.5 16.9V7.1L12 2.2Z"
            fill="#68217A"
          />
          <path
            d="M12.7 15.2a3.8 3.8 0 1 1 0-6.4l-1.15 1.15a2.15 2.15 0 1 0 0 4.1l1.15 1.15Z"
            fill="#FFFFFF"
          />
          <path
            d="M14.3 10.6h3.2M14.3 13.1h3.2M15.3 9.5l-.4 4.7M17 9.5l-.4 4.7"
            stroke="#FFFFFF"
            strokeWidth="1.15"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'powershell':
      return (
        <svg {...shared}>
          <rect x="2.2" y="4" width="19.6" height="16" rx="3" fill="#1E56A0" />
          <path
            d="M7 8.4 12.2 12 7 15.6"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M12.8 15.6h4.4"
            stroke="#FFFFFF"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'cpp':
      return (
        <svg {...shared}>
          <path
            d="M12 2.2 20.5 7.1v9.8L12 21.8 3.5 16.9V7.1L12 2.2Z"
            fill="#00599C"
          />
          <path
            d="M11.6 15.2a3.7 3.7 0 1 1 0-6.4l-1.1 1.15a2.1 2.1 0 1 0 0 4.1l1.1 1.15Z"
            fill="#FFFFFF"
          />
          <path
            d="M13.6 12h2.4M14.8 10.8v2.4M17 12h2.4M18.2 10.8v2.4"
            stroke="#FFFFFF"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'react-native':
      return (
        <svg {...shared}>
          <rect
            x="6.5"
            y="2.5"
            width="11"
            height="19"
            rx="2.5"
            stroke="#0284C7"
            strokeWidth="1.5"
          />
          <circle cx="12" cy="11.5" r="1.4" fill="#0EA5E9" />
          <ellipse cx="12" cy="11.5" rx="4.2" ry="1.8" stroke="#0EA5E9" strokeWidth="1.1" />
          <ellipse
            cx="12"
            cy="11.5"
            rx="4.2"
            ry="1.8"
            stroke="#0EA5E9"
            strokeWidth="1.1"
            transform="rotate(60 12 11.5)"
          />
          <ellipse
            cx="12"
            cy="11.5"
            rx="4.2"
            ry="1.8"
            stroke="#0EA5E9"
            strokeWidth="1.1"
            transform="rotate(120 12 11.5)"
          />
          <circle cx="12" cy="18.6" r="0.8" fill="#0284C7" />
        </svg>
      );

    case 'flutter':
      return (
        <svg {...shared}>
          <path d="M13.5 2.5 4.2 11.8l2.8 2.8 12.1-12.1h-5.6Z" fill="#47C5FB" />
          <path d="M13.5 11.2 8.4 16.3l2.8 2.8 7.9-7.9h-5.6Z" fill="#47C5FB" />
          <path d="M11.2 19.1 13.5 21.5h5.6l-5.1-5.2-2.8 2.8Z" fill="#00569E" />
          <path d="M8.4 16.3 11.2 19.1l2.8-2.8-2.8-2.8-2.8 2.8Z" fill="#00B5F8" />
        </svg>
      );

    case 'dart':
      return (
        <svg {...shared}>
          <path d="M6.5 6.5 14 3l6.5 6.5V17L17 20.5H9.5L4 15V9L6.5 6.5Z" fill="#0175C2" />
          <path d="M6.5 6.5H15l5.5 5.5v5l-3.5 3.5-10.5-10.5V6.5Z" fill="#13B9FD" />
          <path d="M6.5 6.5 4 9v6l5.5 5.5H17l-10.5-14Z" fill="#02569B" />
        </svg>
      );

    case 'postgresql':
      return (
        <svg {...shared}>
          <path
            d="M16.8 5.2c-1.8-.9-3.9-.7-4.8.2-.9-.9-3-.9-4.8 0C5 6.5 4.5 9.2 5.4 12.3c.7 2.4 2.2 4.1 3.5 4.1.6 0 1-.4 1.3-1v3.2c0 1.2.9 2.2 2.1 2.2 1.1 0 2-.9 2-2v-1.2c1.6-.4 3.4-2.2 4.1-4.8.9-3.2.2-6.5-1.6-7.6Z"
            fill="#336791"
          />
          <circle cx="9.6" cy="9.6" r="1" fill="#FFFFFF" />
          <path
            d="M12.2 12.2v5.4c0 .8-.5 1.3-1.1 1.3"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'mysql':
      return (
        <svg {...shared}>
          <ellipse cx="12" cy="6.2" rx="7.5" ry="2.8" fill="#00758F" />
          <path
            d="M4.5 6.2v5.6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6.2"
            stroke="#00758F"
            strokeWidth="1.7"
          />
          <path
            d="M4.5 11.8v5.6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-5.6"
            stroke="#F29111"
            strokeWidth="1.7"
          />
        </svg>
      );

    case 'mongodb':
      return (
        <svg {...shared}>
          <path
            d="M12 2.5c2.9 3.6 5.4 6.6 5.4 10.6 0 3.6-2.2 6.2-4.8 7.1l-.6 1.8-.6-1.8c-2.6-.9-4.8-3.5-4.8-7.1 0-4 2.5-7 5.4-10.6Z"
            fill="#47A248"
          />
          <path
            d="M12 4.5v15.6"
            stroke="#EBF7F1"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'prisma':
      return (
        <svg {...shared}>
          <path
            d="M11.1 3.3 4.3 15.8c-.35.65-.02 1.45.68 1.65l6.8 2c.45.13.94.04 1.31-.24l6.2-4.65c.55-.42.73-1.18.42-1.8L13.3 3.2c-.48-.95-1.72-.9-2.2.1Z"
            className="stroke-text-primary"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M12.2 4.2 11.4 19"
            className="stroke-text-primary"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'git':
      return (
        <svg {...shared}>
          <rect
            x="12"
            y="2.2"
            width="13.8"
            height="13.8"
            rx="2.6"
            transform="rotate(45 12 2.2)"
            fill="#F05032"
          />
          <circle cx="10.2" cy="9.2" r="1.3" fill="#FFFFFF" />
          <circle cx="10.2" cy="15.2" r="1.3" fill="#FFFFFF" />
          <circle cx="14.5" cy="12.2" r="1.3" fill="#FFFFFF" />
          <path
            d="M10.2 10.5v3.4M11.2 9.9l2.3 1.7"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'github':
      return (
        <svg {...shared}>
          <path
            fillRule="evenodd"
            clipRule="evenodd"
            d="M12 2.5C6.75 2.5 2.5 6.82 2.5 12.14c0 4.26 2.72 7.87 6.5 9.15.48.09.65-.21.65-.46 0-.23-.01-.99-.01-1.8-2.64.58-3.2-1.14-3.2-1.14-.43-1.12-1.06-1.42-1.06-1.42-.86-.6.07-.59.07-.59.96.07 1.46 1 1.46 1 .85 1.48 2.23 1.05 2.77.8.09-.62.33-1.05.6-1.29-2.11-.24-4.33-1.07-4.33-4.77 0-1.05.37-1.91.98-2.59-.1-.24-.43-1.22.09-2.55 0 0 .8-.26 2.62.99a9.02 9.02 0 0 1 4.76 0c1.82-1.25 2.62-.99 2.62-.99.52 1.33.19 2.31.09 2.55.61.68.98 1.54.98 2.59 0 3.71-2.22 4.53-4.34 4.77.34.3.65.89.65 1.8 0 1.3-.01 2.34-.01 2.66 0 .26.17.56.66.46 3.77-1.28 6.49-4.89 6.49-9.15C21.5 6.82 17.25 2.5 12 2.5Z"
            className="fill-text-primary"
          />
        </svg>
      );

    case 'docker':
      return (
        <svg {...shared}>
          <path
            d="M4.2 12.5h15.2c.9 0 1.5-.2 2.1-.6-.4-.9-1.2-1.3-2.1-1.3-.2-1-.9-1.7-1.7-2.1-.5.6-.7 1.5-.5 2.3H4.2v1.7Z"
            fill="#2496ED"
          />
          <rect x="6" y="9.2" width="2.3" height="2" rx="0.3" fill="#2496ED" />
          <rect x="8.8" y="9.2" width="2.3" height="2" rx="0.3" fill="#2496ED" />
          <rect x="11.6" y="9.2" width="2.3" height="2" rx="0.3" fill="#2496ED" />
          <rect x="8.8" y="6.7" width="2.3" height="2" rx="0.3" fill="#2496ED" />
          <rect x="11.6" y="6.7" width="2.3" height="2" rx="0.3" fill="#2496ED" />
          <path
            d="M3.5 12.6c0 4.2 3 6.9 7.6 6.9 4.5 0 7.7-2.3 9-6.2H3.5v-.7Z"
            fill="#1D7AD8"
          />
        </svg>
      );

    case 'vscode':
      return (
        <svg {...shared}>
          <path
            d="M17.5 3.2 21 4.9v14.2l-3.5 1.7L6.2 12 17.5 3.2Z"
            fill="#007ACC"
          />
          <path
            d="M3.4 8.2 5 7l12.5 9.8v3.9L3.4 8.2Z"
            fill="#22A6F2"
          />
          <path
            d="M3.4 15.8 5 17 17.5 7.2V3.3L3.4 15.8Z"
            fill="#1F9CF0"
          />
        </svg>
      );

    case 'figma':
      return (
        <svg {...shared}>
          <path d="M8.5 3h3.5v6H8.5a3 3 0 1 1 0-6Z" fill="#F24E1E" />
          <path d="M12 3h3.5a3 3 0 1 1 0 6H12V3Z" fill="#FF7262" />
          <path d="M12 9h3.5a3 3 0 1 1 0 6H12V9Z" fill="#1ABCFE" />
          <path d="M8.5 9H12v6H8.5a3 3 0 1 1 0-6Z" fill="#A259FF" />
          <path d="M8.5 15H12v3a3 3 0 1 1-3.5-3Z" fill="#0ACF83" />
        </svg>
      );

    case 'postman':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9.5" fill="#FF6C37" />
          <path
            d="M15.8 8.2 10.7 13.3l-2.3-.9 1.6-1.6 1.5.5 3.2-3.2 1.1.1Z"
            fill="#FFFFFF"
          />
          <circle cx="14.9" cy="9.1" r="1.1" fill="#FFFFFF" />
        </svg>
      );

    case 'playwright':
      return (
        <svg {...shared}>
          <path
            d="M3.5 6.5c2.2-.8 4.9-.8 7.2 0v5.2c0 2.6-1.6 4.7-3.6 5.5-2-.8-3.6-2.9-3.6-5.5V6.5Z"
            fill="#2EAD33"
          />
          <path
            d="M13.3 5.5c2.2-.8 4.9-.8 7.2 0v5.4c0 2.7-1.6 4.9-3.6 5.7-2-.8-3.6-3-3.6-5.7V5.5Z"
            fill="#E2574C"
          />
          <circle cx="5.9" cy="9.8" r="0.8" fill="#FFFFFF" />
          <circle cx="8.3" cy="9.8" r="0.8" fill="#FFFFFF" />
          <circle cx="15.7" cy="9.1" r="0.8" fill="#FFFFFF" />
          <circle cx="18.1" cy="9.1" r="0.8" fill="#FFFFFF" />
        </svg>
      );

    case 'orca':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="10" className="fill-text-primary" />
          <path
            d="M5.5 14.5c1.2-4.2 5-7 9.4-7 1.4 0 2.6.4 3.5 1.1-.8 1.5-1.3 2.8-1.3 4.4 0 1.4.4 2.5 1 3.3-1.8.8-3.9 1.2-6.1 1.2-2.6 0-4.9-.9-6.5-3Z"
            className="fill-text-inverse"
          />
          <ellipse cx="14.3" cy="11.4" rx="2.1" ry="1.25" fill="#38BDF8" transform="rotate(-12 14.3 11.4)" />
        </svg>
      );

    case 'gemini':
      return (
        <svg {...shared}>
          <path
            d="M12 2.2c1.2 4.8 5 8.6 9.8 9.8-4.8 1.2-8.6 5-9.8 9.8-1.2-4.8-5-8.6-9.8-9.8 4.8-1.2 8.6-5 9.8-9.8Z"
            fill="#38BDF8"
          />
          <path
            d="M12 5.4c.8 3.2 3.4 5.8 6.6 6.6-3.2.8-5.8 3.4-6.6 6.6-.8-3.2-3.4-5.8-6.6-6.6 3.2-.8 5.8-3.4 6.6-6.6Z"
            fill="#1D4ED8"
            fillOpacity="0.45"
          />
        </svg>
      );

    case 'codex':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="10" fill="#10A37F" />
          <path
            d="M12 6.8a3 3 0 0 1 2.7 1.7l2.1 1.2a3 3 0 0 1 0 5.2l-2.1 1.2a3 3 0 0 1-5.4 0l-2.1-1.2a3 3 0 0 1 0-5.2l2.1-1.2A3 3 0 0 1 12 6.8Z"
            stroke="#FFFFFF"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2" fill="#FFFFFF" />
        </svg>
      );

    case 'claude':
      return (
        <svg {...shared}>
          <rect x="2" y="2" width="20" height="20" rx="5" fill="#D97757" />
          <path
            d="M12 5.5v13M5.5 12h13M7.4 7.4l9.2 9.2M16.6 7.4l-9.2 9.2"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'copilot':
      return (
        <svg {...shared}>
          <path
            d="M6.5 9.5a5.5 5.5 0 0 1 11 0v1.3c1.2.4 2 1.5 2 2.9v1.5c0 1.4-1.1 2.5-2.5 2.8-1.5.4-3.2.6-5 .6s-3.5-.2-5-.6c-1.4-.3-2.5-1.4-2.5-2.8v-1.5c0-1.4.8-2.5 2-2.9V9.5Z"
            className="stroke-text-primary"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <rect x="7.5" y="10.2" width="3.8" height="3.8" rx="1.2" fill="#38BDF8" />
          <rect x="12.7" y="10.2" width="3.8" height="3.8" rx="1.2" fill="#38BDF8" />
        </svg>
      );

    case 'supabase':
      return (
        <svg {...shared}>
          <path
            d="M13.5 3.2 5.4 13.4c-.5.6 0 1.5.8 1.5H12v5.9c0 .8 1 1.2 1.5.5l8.1-10.2c.5-.6 0-1.5-.8-1.5H15V3.7c0-.8-1-1.2-1.5-.5Z"
            fill="#3ECF8E"
          />
          <path
            d="M13.5 3.2 5.4 13.4c-.5.6 0 1.5.8 1.5H12V3.7c0-.8.9-1.1 1.5-.5Z"
            fill="#24B47E"
          />
        </svg>
      );

    case 'cloudflare':
      return (
        <svg {...shared}>
          <path
            d="M17.2 16.8H6.5a3.5 3.5 0 0 1-.5-6.95A5.4 5.4 0 0 1 16.4 8.7a3.9 3.9 0 0 1 .8 8.1Z"
            fill="#F38020"
          />
          <path
            d="M17.8 11.4a3.2 3.2 0 0 1 2.9 3.2 2.2 2.2 0 0 1-2.2 2.2h-4.5"
            fill="#FAAE40"
          />
        </svg>
      );

    case 'firebase':
      return (
        <svg {...shared}>
          <path
            d="M6.2 16.8 8.6 4.5c.15-.7 1.1-.8 1.4-.15l2.5 4.9 2.3-2.6c.45-.5 1.3-.3 1.45.35l2.15 9.8-6.4 3.7-5.8-3.7Z"
            fill="#FFCA28"
          />
          <path
            d="M6.2 16.8 12.5 9.25 18.4 16.8l-6.4 3.7-5.8-3.7Z"
            fill="#FFA000"
          />
          <path
            d="M6.2 16.8 12 20.5l6.4-3.7-6.1-3.1-6.1 3.1Z"
            fill="#F57C00"
          />
        </svg>
      );

    case 'mariadb':
      return (
        <svg {...shared}>
          <path
            d="M4.2 15.8c2.2-1.5 4.8-2.2 7.5-1.8 2.4.4 4.5 1.5 7.4 1.1.7-.1 1.1-.6.9-1.2-.5-1.6-2.2-3.4-4.7-4.5-1.4-.6-3.1-.9-4.5-2.1-.6-.5-1.5-.3-1.8.4-.7 1.7-1.6 3.5-4.8 4.9-.9.4-1 2.5 0 3.2Z"
            fill="#0284C7"
          />
          <circle cx="9.6" cy="9.4" r="1" fill="#FFFFFF" />
          <path
            d="M4 18.2c2.8-1 5.4-1 8 0s5.2 1 8 0"
            stroke="#38BDF8"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'xampp':
      return (
        <svg {...shared}>
          <rect x="2.5" y="2.5" width="19" height="19" rx="4.5" fill="#FB7A24" />
          <path
            d="M7.8 7.5c1.5 1.8 2.9 3.1 4.2 4.5 1.3-1.4 2.7-2.7 4.2-4.5M7.8 16.5c1.5-1.8 2.9-3.1 4.2-4.5 1.3 1.4 2.7 2.7 4.2 4.5"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
