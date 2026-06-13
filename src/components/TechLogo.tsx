import React from "react";

interface TechLogoProps {
  name: string;
  className?: string;
}

export function TechLogo({ name, className = "h-8 w-8" }: TechLogoProps) {
  const logos: Record<string, React.ReactNode> = {
    react: (
      <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="0" cy="0" r="2.05" fill="currentColor" />
        <g stroke="currentColor" strokeWidth="1" fill="none">
          <ellipse rx="11" ry="4.2" />
          <ellipse rx="11" ry="4.2" transform="rotate(60)" />
          <ellipse rx="11" ry="4.2" transform="rotate(120)" />
        </g>
      </svg>
    ),
    nextjs: (
      <svg viewBox="0 0 180 180" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
        <mask id="next-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="180" height="180">
          <circle cx="90" cy="90" r="90" fill="black" />
        </mask>
        <g mask="url(#next-mask)">
          <circle cx="90" cy="90" r="90" fill="currentColor" fillOpacity="0.05" stroke="currentColor" strokeWidth="6" />
          <path d="M149.508 157.52L69.142 54H54v72h12.162V71.868l69.756 90.138c4.89-4.722 9.42-9.912 13.59-15.486z" fill="currentColor" />
          <path d="M115 54h12v72h-12V54z" fill="currentColor" />
        </g>
      </svg>
    ),
    openai: (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
        <path d="M4.5 16.5c-1.5-2.5-1.3-4.5.5-5.5 1-.5 2-.2 3 .5l4 2.5v-5c0-2.8 1.8-3.8 3.5-2.8 1.7 1 1.7 3.5 0 5.5l-4.5 2.5 4.5 2.5c1.7 1 1.7 3.5 0 5.5-1.7 1-3.5 0-3.5-2.8v-5l-4 2.5c-1 .7-2 1-3 .5-1.8-1-2-3-.5-5.5z" />
        <path d="M12 2v20M2 12h20" strokeWidth="0.5" strokeDasharray="2 2" opacity="0.3" />
      </svg>
    ),
    aws: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M11.62 13.3c-.66.07-1.35.13-1.92.25-1.29.28-2.5.85-3.15 2.05-.33.6-.46 1.3-.23 1.96.24.68.8 1.18 1.48 1.39.75.24 1.56.12 2.3-.16 1.13-.44 1.95-1.34 2.53-2.38.48-.87.72-1.87.82-2.86.03-.3-.02-.32-.29-.26-.53.05-1.04.05-1.54.05zm8.93 2.05c-.17-.4-.36-.8-.56-1.18-.08-.15-.17-.13-.27.01-.58.82-1.3 1.5-2.18 2.02-.93.55-1.97.83-3.06.88-.33.02-.45.18-.34.49.1.27.24.53.38.78.1.18.23.19.4.11 1.3-.64 2.37-1.58 3.25-2.73.13-.17.24-.37.38-.58zm-7.6-6.6c-.66.01-1.3.16-1.86.53-1.15.75-1.36 2.22-.5 3.22.42.5.99.78 1.62.9 1.15.22 2.22-.1 3.12-.86.94-.79 1.4-1.84 1.43-3.08.01-.32-.08-.4-.39-.37-.8.08-1.61.16-2.42.16z" />
        <path d="M22.06 18.2c-.37-.47-.84-.88-1.35-1.23-.2-.14-.29-.11-.42.12-.76 1.37-1.89 2.4-3.34 3.03-1.58.69-3.26.85-4.95.55-2.02-.36-3.8-1.36-5.18-2.92-.3-.34-.58-.33-.87.03-.4.5-.78 1.02-1.15 1.55-.17.25-.14.4.14.6 2.02 1.49 4.3 2.36 6.8 2.56 2.76.22 5.42-.3 7.84-1.7 1.43-.83 2.62-1.92 3.54-3.28.16-.24.16-.42-.06-.62z" />
        <path d="M22.68 15.34c-.16-.62-.35-1.24-.58-1.84-.09-.24-.22-.3-.42-.13-.42.34-.84.69-1.24 1.05-.18.16-.14.28-.01.44.38.48.72.99.98 1.56.12.26.25.28.43.08.3-.34.56-.73.84-1.16z" />
      </svg>
    ),
    postgresql: (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 14.5c0 .83-.67 1.5-1.5 1.5s-1.5-.67-1.5-1.5V13c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5v3.5zm0-7.5c0 .83-.67 1.5-1.5 1.5S10 9.83 10 9s.67-1.5 1.5-1.5 1.5.67 1.5 1.5v0z" />
        <path d="M8 12.5a4 4 0 0 1 8 0" />
      </svg>
    ),
    tailwind: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 6.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5 1.5.37 2.57 1.48 3.75 2.68C16.17 13.63 17.83 14.5 20.5 14.5c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-1.5-.37-2.57-1.48-3.75-2.68C16.33 7.37 14.67 6.5 12 6.5zM7 14.5c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5 1.5.37 2.57 1.48 3.75 2.68C11.17 21.63 12.83 22.5 15.5 22.5c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-1.5-.37-2.57-1.48-3.75-2.68C11.33 15.37 9.67 14.5 7 14.5z" transform="scale(0.8) translate(3, 1)" />
      </svg>
    ),
    typescript: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 0H2C.9 0 0 .9 0 2v20c0 1.1.9 2 2 2h20c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2zM12.2 19c0 1.3-1 2-2.7 2-1.4 0-2.3-.7-2.6-1.5l1.5-.9c.2.5.6.8 1.1.8.6 0 .9-.3.9-.8v-7.1h1.8V19zm7.3-1.6c-.3.9-1.2 1.6-2.6 1.6-1.7 0-2.8-1.1-2.8-2.8V13.8c0-1.7 1.1-2.8 2.8-2.8 1.4 0 2.2.6 2.5 1.5l-1.5.9c-.2-.5-.5-.8-.9-.8-.6 0-.9.4-.9.9v2.5c0 .6.3.9.9.9.4 0 .7-.3.9-.8l1.6.8z" />
      </svg>
    ),
    framer: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 0h16v8h-8zM4 8h8l8 8H4zM12 16h8v8z" />
      </svg>
    ),
    nodejs: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2L4.27 6.42v8.94L12 19.8l7.73-4.44V6.42L12 2zm6.27 12.44l-6.27 3.6-6.27-3.6V7.42l6.27-3.6 6.27 3.6v7.02zM12 6.55l-4.42 2.55v4.98L12 16.63l4.42-2.55V9.1L12 6.55zm0 8.04l-2.61-1.5v-3l2.61 1.5 2.61-1.5v3l-2.61 1.5z" />
      </svg>
    ),
    docker: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M13.983 8.878h-2.274V6.604h2.274v2.274zm-.005 2.802h-2.274v2.274h2.274v-2.274zm-2.802 0H8.902v2.274h2.274v-2.274zm-2.802 0H6.101v2.274h2.274v-2.274zm-2.802 0H3.299v2.274h2.274v-2.274zm8.406-2.802H11.71V6.604h2.274v2.274zm-2.802 0H8.902V6.604h2.274v2.274zm-2.802 0H6.101V6.604h2.274v2.274zm8.406 0h2.274V6.604h-2.274v2.274zm2.802 0h2.274V6.604H17.38v2.274zM22.847 11.51c-.48-.68-1.198-1.007-2.15-1.007h-.29v.777c0 1.432-.619 2.505-1.84 3.195.14.37.262.748.368 1.137.357.07.72.106 1.085.106 2.53 0 4.07-1.8 3.86-3.83-.047-.453-.16-.867-.373-1.22l.34-.158zm-4.707 3.393c.968-.52 1.458-1.32 1.458-2.392v-.235h-1.458v2.627zM2.001 14.887c.106.96.619 1.765 1.54 2.417.848.6 1.933.914 3.25.94a15.42 15.42 0 0 0 5.485-.758c2.4-.9 4.364-2.585 5.895-5.053l-1.026-.74c-1.29 2.05-2.927 3.42-4.908 4.116-1.57.55-3.26.687-5.07.41-1.365-.21-2.435-.63-3.21-1.26a3.78 3.78 0 0 1-1.282-1.92L2.001 14.887z" />
      </svg>
    ),
    graphql: (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 16.5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm-2-5c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm0-3c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
      </svg>
    ),
  };

  const selectedLogo = logos[name.toLowerCase()] || (
    // Default fallback simple terminal/code icon
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" xmlns="http://www.w3.org/2000/svg">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );

  return <>{selectedLogo}</>;
}
