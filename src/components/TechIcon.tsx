import React from 'react';
import {
  BarChart3,
  Briefcase,
  CheckCircle2,
  Code2,
  Compass,
  Database,
  FileSpreadsheet,
  GitBranch,
  Layers,
  Lightbulb,
  LineChart,
  Palette,
  Search,
  ShieldCheck,
  Workflow,
} from 'lucide-react';

interface TechIconProps {
  iconKey: string;
  className?: string;
}

export const TechIcon: React.FC<TechIconProps> = ({
  iconKey,
  className = 'w-4 h-4 text-[#1E7A50]',
}) => {
  switch (iconKey) {
    case 'powerbi':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect x="4" y="13" width="3.5" height="7" rx="1" fill="currentColor" opacity="0.55" />
          <rect x="10.25" y="9" width="3.5" height="11" rx="1" fill="currentColor" opacity="0.8" />
          <rect x="16.5" y="4" width="3.5" height="16" rx="1" fill="currentColor" />
        </svg>
      );
    case 'powerquery':
      return <Workflow className={className} aria-hidden="true" />;
    case 'dax':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M5 17L10 7L14 14L19 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="19" cy="7" r="1.5" fill="currentColor" />
        </svg>
      );
    case 'dashboard':
      return <BarChart3 className={className} aria-hidden="true" />;
    case 'kpi':
      return <LineChart className={className} aria-hidden="true" />;
    case 'sql':
      return <Database className={className} aria-hidden="true" />;
    case 'mysql':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <ellipse cx="12" cy="6.5" rx="7" ry="2.8" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M5 6.5V12C5 13.55 8.13 14.8 12 14.8C15.87 14.8 19 13.55 19 12V6.5"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M5 12V17.5C5 19.05 8.13 20.3 12 20.3C15.87 20.3 19 19.05 19 17.5V12"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );
    case 'java':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M6 11H16V15C16 17.76 13.76 20 11 20C8.24 20 6 17.76 6 15V11Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
          <path
            d="M16 12H17.5C18.88 12 20 13.12 20 14.5C20 15.88 18.88 17 17.5 17H16"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M9 7.5C9 6.5 10 6 10 5M13 7.5C13 6.5 14 6 14 5"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'figma':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <path
            d="M9 3.5H12V9.5H9C7.34 9.5 6 8.16 6 6.5C6 4.84 7.34 3.5 9 3.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M12 3.5H15C16.66 3.5 18 4.84 18 6.5C18 8.16 16.66 9.5 15 9.5H12V3.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M9 9.5H12V15.5H9C7.34 15.5 6 14.16 6 12.5C6 10.84 7.34 9.5 9 9.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M9 15.5H12V18.5C12 20.16 10.66 21.5 9 21.5C7.34 21.5 6 20.16 6 18.5C6 16.84 7.34 15.5 9 15.5Z"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <circle cx="15" cy="12.5" r="3" stroke="currentColor" strokeWidth="1.75" />
        </svg>
      );
    case 'html':
      return <Code2 className={className} aria-hidden="true" />;
    case 'css':
      return <Palette className={className} aria-hidden="true" />;
    case 'javascript':
      return (
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className={className}
        >
          <rect
            x="3.5"
            y="3.5"
            width="17"
            height="17"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.75"
          />
          <path
            d="M10.5 10.5V15.5C10.5 16.33 9.83 17 9 17C8.35 17 7.8 16.6 7.6 16"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
          <path
            d="M16.5 11.4C16.2 10.85 15.65 10.5 14.95 10.5C13.95 10.5 13.3 11.1 13.3 11.95C13.3 12.85 14.05 13.25 15.05 13.55C16.05 13.85 16.7 14.3 16.7 15.25C16.7 16.25 15.9 17 14.75 17C13.8 17 13.15 16.55 12.85 15.9"
            stroke="currentColor"
            strokeWidth="1.65"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'eda':
      return <Search className={className} aria-hidden="true" />;
    case 'modeling':
      return <Layers className={className} aria-hidden="true" />;
    case 'etl':
      return <GitBranch className={className} aria-hidden="true" />;
    case 'quality':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'excel':
      return <FileSpreadsheet className={className} aria-hidden="true" />;
    case 'rules':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'process':
      return <Workflow className={className} aria-hidden="true" />;
    case 'decision':
      return <Compass className={className} aria-hidden="true" />;
    case 'problem':
      return <Lightbulb className={className} aria-hidden="true" />;
    case 'analytics':
      return <CheckCircle2 className={className} aria-hidden="true" />;
    default:
      return <BarChart3 className={className} aria-hidden="true" />;
  }
};
