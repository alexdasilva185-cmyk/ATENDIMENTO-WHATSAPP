import { useState } from 'react';
import { siteConfig } from '../config/siteConfig';

function MonogramMark() {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[47px] w-[47px] shrink-0"
      aria-hidden="true"
    >
      <rect
        x="0.75"
        y="0.75"
        width="34.5"
        height="34.5"
        rx="8.25"
        fill="#121215"
        stroke="rgba(255, 32, 32, 0.4)"
        strokeWidth="1.5"
      />
      <path
        d="M18 8.5L26.5 26.5H22.4L20.65 22.5H15.35L13.6 26.5H9.5L18 8.5ZM18 14.35L16.35 19.25H19.65L18 14.35Z"
        fill="#FFFFFF"
      />
      <rect x="13.5" y="21.25" width="9" height="2" rx="1" fill="#FF2020" />
    </svg>
  );
}

export function BrandLogo() {
  const { companyName, logo } = siteConfig;
  const [imageFailed, setImageFailed] = useState(false);

  const showCustomImage = Boolean(logo.imageUrl) && !imageFailed;

  return (
    <header className="flex items-center justify-center">
      {showCustomImage ? (
        <img
          src={logo.imageUrl}
          alt={logo.alt || companyName}
          width={234}
          height={52}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImageFailed(true)}
          className="h-[47px] w-auto max-w-[260px] object-contain sm:h-[52px]"
        />
      ) : (
        <div className="inline-flex items-center justify-center gap-3.5">
          <MonogramMark />
          <span className="text-[1.3rem] font-semibold tracking-tight text-white sm:text-[1.45rem] whitespace-nowrap">
            {companyName}
          </span>
        </div>
      )}
    </header>
  );
}
