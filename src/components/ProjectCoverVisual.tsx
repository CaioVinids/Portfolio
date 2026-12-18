import React from 'react';

interface ProjectCoverVisualProps {
  projectId: string;
  indexLabel: string;
  title: string;
}

export const ProjectCoverVisual: React.FC<ProjectCoverVisualProps> = ({
  projectId,
  indexLabel,
  title,
}) => {
  const renderPattern = () => {
    switch (projectId) {
      case 'sao-paulo-fc-analytics':
        return (
          <svg
            viewBox="0 0 320 200"
            fill="none"
            aria-hidden="true"
            className="w-full h-full"
          >
            <rect x="24" y="24" width="272" height="152" rx="10" fill="#FFFFFF" stroke="#DDE5DE" />
            <rect x="42" y="42" width="76" height="42" rx="6" fill="#F5F7F3" stroke="#DDE5DE" />
            <rect x="126" y="42" width="76" height="42" rx="6" fill="#F5F7F3" stroke="#DDE5DE" />
            <rect x="210" y="42" width="68" height="42" rx="6" fill="#1E7A50" fillOpacity="0.1" stroke="#1E7A50" strokeOpacity="0.35" />
            <rect x="52" y="53" width="32" height="5" rx="2" fill="#69756D" fillOpacity="0.45" />
            <rect x="52" y="64" width="44" height="9" rx="2" fill="#111815" />
            <rect x="136" y="53" width="36" height="5" rx="2" fill="#69756D" fillOpacity="0.45" />
            <rect x="136" y="64" width="46" height="9" rx="2" fill="#1E7A50" />
            <rect x="220" y="53" width="32" height="5" rx="2" fill="#1E7A50" fillOpacity="0.7" />
            <rect x="220" y="64" width="40" height="9" rx="2" fill="#1E7A50" />
            <rect x="42" y="96" width="236" height="62" rx="6" fill="#FFFFFF" stroke="#DDE5DE" />
            <rect x="60" y="128" width="18" height="18" rx="2" fill="#1E7A50" fillOpacity="0.35" />
            <rect x="88" y="116" width="18" height="30" rx="2" fill="#1E7A50" />
            <rect x="116" y="122" width="18" height="24" rx="2" fill="#36A875" />
            <rect x="144" y="110" width="18" height="36" rx="2" fill="#111815" />
            <rect x="172" y="120" width="18" height="26" rx="2" fill="#1E7A50" fillOpacity="0.75" />
            <rect x="200" y="114" width="18" height="32" rx="2" fill="#1E7A50" />
            <rect x="228" y="124" width="18" height="22" rx="2" fill="#36A875" />
          </svg>
        );
      case 'brasil-copas-analytics':
        return (
          <svg
            viewBox="0 0 320 200"
            fill="none"
            aria-hidden="true"
            className="w-full h-full"
          >
            <rect x="24" y="24" width="272" height="152" rx="10" fill="#FFFFFF" stroke="#DDE5DE" />
            <rect x="42" y="42" width="112" height="116" rx="6" fill="#F5F7F3" stroke="#DDE5DE" />
            <rect x="166" y="42" width="112" height="54" rx="6" fill="#1E7A50" fillOpacity="0.1" stroke="#1E7A50" strokeOpacity="0.35" />
            <rect x="166" y="104" width="112" height="54" rx="6" fill="#F5F7F3" stroke="#DDE5DE" />
            <circle cx="98" cy="96" r="28" stroke="#DDE5DE" strokeWidth="10" />
            <path
              d="M98 68 A28 28 0 1 1 73 109"
              stroke="#1E7A50"
              strokeWidth="10"
              strokeLinecap="round"
            />
            <rect x="64" y="138" width="68" height="6" rx="2" fill="#111815" />
            <rect x="182" y="58" width="64" height="6" rx="2" fill="#1E7A50" />
            <rect x="182" y="72" width="44" height="9" rx="2" fill="#111815" />
            <path
              d="M180 142L204 128L228 134L252 118L266 122"
              stroke="#1E7A50"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        );
      case 'ticket-flow-analytics':
        return (
          <svg
            viewBox="0 0 320 200"
            fill="none"
            aria-hidden="true"
            className="w-full h-full"
          >
            <rect x="24" y="24" width="272" height="152" rx="10" fill="#FFFFFF" stroke="#DDE5DE" />
            <rect x="40" y="40" width="48" height="120" rx="6" fill="#111815" />
            <rect x="50" y="52" width="28" height="6" rx="2" fill="#36A875" />
            <rect x="50" y="68" width="24" height="4" rx="2" fill="#F5F7F3" fillOpacity="0.55" />
            <rect x="50" y="80" width="28" height="4" rx="2" fill="#F5F7F3" fillOpacity="0.55" />
            <rect x="50" y="92" width="20" height="4" rx="2" fill="#F5F7F3" fillOpacity="0.55" />
            <rect x="98" y="40" width="180" height="48" rx="6" fill="#F5F7F3" stroke="#DDE5DE" />
            <rect x="112" y="54" width="48" height="6" rx="2" fill="#1E7A50" />
            <rect x="112" y="66" width="88" height="8" rx="2" fill="#111815" />
            <rect x="98" y="98" width="180" height="62" rx="6" fill="#FFFFFF" stroke="#DDE5DE" />
            <rect x="112" y="114" width="152" height="8" rx="3" fill="#F5F7F3" />
            <rect x="112" y="114" width="108" height="8" rx="3" fill="#1E7A50" />
            <rect x="112" y="132" width="152" height="8" rx="3" fill="#F5F7F3" />
            <rect x="112" y="132" width="88" height="8" rx="3" fill="#36A875" />
          </svg>
        );
      case 'data-flight-analytics':
        return (
          <svg
            viewBox="0 0 320 200"
            fill="none"
            aria-hidden="true"
            className="w-full h-full"
          >
            <rect x="24" y="24" width="272" height="152" rx="10" fill="#FFFFFF" stroke="#DDE5DE" />
            <rect x="42" y="42" width="76" height="44" rx="6" fill="#F5F7F3" stroke="#DDE5DE" />
            <rect x="128" y="42" width="76" height="44" rx="6" fill="#F5F7F3" stroke="#DDE5DE" />
            <rect x="214" y="42" width="64" height="44" rx="6" fill="#1E7A50" fillOpacity="0.1" stroke="#1E7A50" strokeOpacity="0.35" />
            <rect x="52" y="54" width="32" height="6" rx="2" fill="#69756D" fillOpacity="0.45" />
            <rect x="52" y="66" width="48" height="10" rx="2" fill="#111815" />
            <rect x="138" y="54" width="32" height="6" rx="2" fill="#69756D" fillOpacity="0.45" />
            <rect x="138" y="66" width="44" height="10" rx="2" fill="#1E7A50" />
            <rect x="224" y="54" width="28" height="6" rx="2" fill="#1E7A50" fillOpacity="0.65" />
            <rect x="224" y="66" width="38" height="10" rx="2" fill="#1E7A50" />
            <path
              d="M42 152L86 132L126 140L174 114L222 122L278 98"
              stroke="#1E7A50"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M42 142L86 146L126 128L174 132L222 110L278 116"
              stroke="#69756D"
              strokeWidth="1.8"
              strokeDasharray="4 3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="174" cy="114" r="4" fill="#1E7A50" />
            <circle cx="278" cy="98" r="4" fill="#36A875" />
          </svg>
        );
      case 'dataroadbr-sinistros':
        return (
          <svg
            viewBox="0 0 320 200"
            fill="none"
            aria-hidden="true"
            className="w-full h-full"
          >
            <rect x="24" y="24" width="272" height="152" rx="10" fill="#FFFFFF" stroke="#DDE5DE" />
            <rect x="44" y="42" width="232" height="20" rx="4" fill="#F5F7F3" />
            <rect x="54" y="49" width="62" height="6" rx="2" fill="#1E7A50" />
            <rect x="130" y="49" width="46" height="6" rx="2" fill="#69756D" fillOpacity="0.45" />
            <rect x="44" y="74" width="232" height="22" rx="4" fill="#FFFFFF" stroke="#DDE5DE" />
            <rect x="44" y="104" width="232" height="22" rx="4" fill="#F5F7F3" />
            <rect x="44" y="134" width="232" height="22" rx="4" fill="#FFFFFF" stroke="#DDE5DE" />
            <circle cx="58" cy="85" r="4" fill="#1E7A50" />
            <circle cx="58" cy="115" r="4" fill="#36A875" />
            <circle cx="58" cy="145" r="4" fill="#111815" />
            <rect x="72" y="82" width="128" height="6" rx="2" fill="#111815" />
            <rect x="72" y="112" width="104" height="6" rx="2" fill="#111815" />
            <rect x="72" y="142" width="84" height="6" rx="2" fill="#111815" />
          </svg>
        );
      case 'planeja-ai':
        return (
          <svg
            viewBox="0 0 320 200"
            fill="none"
            aria-hidden="true"
            className="w-full h-full"
          >
            <rect x="24" y="24" width="272" height="152" rx="10" fill="#FFFFFF" stroke="#DDE5DE" />
            <rect x="44" y="42" width="144" height="62" rx="6" fill="#F5F7F3" stroke="#DDE5DE" />
            <rect x="200" y="42" width="76" height="62" rx="6" fill="#1E7A50" fillOpacity="0.1" stroke="#1E7A50" strokeOpacity="0.35" />
            <rect x="44" y="116" width="232" height="42" rx="6" fill="#F5F7F3" stroke="#DDE5DE" />
            <path
              d="M58 84L88 68L118 76L148 56L174 62"
              stroke="#1E7A50"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="148" cy="56" r="3.5" fill="#1E7A50" />
            <rect x="214" y="58" width="48" height="6" rx="2" fill="#1E7A50" />
            <rect x="214" y="72" width="36" height="10" rx="2" fill="#111815" />
            <rect x="58" y="131" width="96" height="6" rx="2" fill="#111815" />
            <rect x="58" y="143" width="144" height="5" rx="2" fill="#69756D" fillOpacity="0.5" />
          </svg>
        );
      case 'triagem-respiratoria-ia':
        return (
          <svg
            viewBox="0 0 320 200"
            fill="none"
            aria-hidden="true"
            className="w-full h-full"
          >
            <rect x="24" y="24" width="272" height="152" rx="10" fill="#FFFFFF" stroke="#DDE5DE" />
            <rect x="44" y="44" width="104" height="112" rx="6" fill="#F5F7F3" stroke="#DDE5DE" />
            <rect x="160" y="44" width="116" height="52" rx="6" fill="#1E7A50" fillOpacity="0.08" stroke="#1E7A50" strokeOpacity="0.35" />
            <rect x="160" y="106" width="54" height="50" rx="6" fill="#F5F7F3" stroke="#DDE5DE" />
            <rect x="222" y="106" width="54" height="50" rx="6" fill="#F5F7F3" stroke="#DDE5DE" />
            <rect x="58" y="60" width="76" height="8" rx="2" fill="#111815" />
            <rect x="58" y="78" width="60" height="6" rx="2" fill="#69756D" fillOpacity="0.5" />
            <rect x="58" y="94" width="68" height="6" rx="2" fill="#69756D" fillOpacity="0.5" />
            <rect x="58" y="128" width="54" height="14" rx="4" fill="#1E7A50" />
            <rect x="174" y="62" width="68" height="6" rx="2" fill="#1E7A50" />
            <rect x="174" y="74" width="44" height="6" rx="2" fill="#1E7A50" fillOpacity="0.5" />
          </svg>
        );
      default:
        return (
          <svg
            viewBox="0 0 320 200"
            fill="none"
            aria-hidden="true"
            className="w-full h-full"
          >
            <rect x="24" y="24" width="272" height="152" rx="10" fill="#FFFFFF" stroke="#DDE5DE" />
            <rect x="46" y="44" width="228" height="64" rx="6" fill="#F5F7F3" stroke="#DDE5DE" />
            <rect x="70" y="68" width="6" height="16" rx="3" fill="#1E7A50" fillOpacity="0.45" />
            <rect x="84" y="60" width="6" height="32" rx="3" fill="#1E7A50" />
            <rect x="98" y="65" width="6" height="22" rx="3" fill="#36A875" />
            <rect x="112" y="56" width="6" height="40" rx="3" fill="#111815" />
            <rect x="126" y="64" width="6" height="24" rx="3" fill="#1E7A50" />
            <rect x="140" y="69" width="6" height="14" rx="3" fill="#36A875" />
            <rect x="164" y="66" width="88" height="6" rx="2" fill="#111815" />
            <rect x="164" y="80" width="64" height="5" rx="2" fill="#69756D" fillOpacity="0.55" />
            <rect x="46" y="120" width="228" height="36" rx="6" fill="#1E7A50" fillOpacity="0.08" stroke="#1E7A50" strokeOpacity="0.3" />
            <rect x="64" y="135" width="124" height="6" rx="2" fill="#1E7A50" />
          </svg>
        );
    }
  };

  return (
    <div className="relative w-full h-full bg-[#EEF2EC] flex items-center justify-center p-2">
      {renderPattern()}
      <span className="sr-only">
        {indexLabel}: {title}
      </span>
    </div>
  );
};
