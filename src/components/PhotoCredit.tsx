import type { SyntheticEvent } from 'react';
import { PLACEHOLDER_IMAGE, type PhotoCredit as Credit } from '@/data/tourLocations';

/** Swap a failed remote photo for the local branded placeholder (once). */
export const handleImageError = (e: SyntheticEvent<HTMLImageElement>) => {
  const img = e.currentTarget;
  if (!img.src.endsWith(PLACEHOLDER_IMAGE)) img.src = PLACEHOLDER_IMAGE;
};

interface Props {
  credit?: Credit;
  isRTL: boolean;
  className?: string;
}

/** CC attribution line: "Photo: Author · License" linking to the source and license. */
// Always rendered LTR in English: author names and licenses are Latin-script.
const PhotoCredit = ({ credit, className = '' }: Props) => {
  if (!credit) return null;
  return (
    <p
      dir="ltr"
      className={`text-[10px] leading-tight text-white/75 [text-shadow:0_1px_2px_rgba(0,0,0,0.6)] ${className}`}
      onClick={(e) => e.stopPropagation()}
    >
      <span>Photo: </span>
      <a href={credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline-offset-2 hover:underline">
        {credit.author}
      </a>
      <span> · </span>
      <a href={credit.licenseUrl} target="_blank" rel="noopener noreferrer license" className="underline-offset-2 hover:underline">
        {credit.license}
      </a>
      <span> · Wikimedia Commons</span>
    </p>
  );
};

export default PhotoCredit;
