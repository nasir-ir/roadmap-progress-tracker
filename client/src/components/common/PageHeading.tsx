/**
 * PageHeading
 *
 * Renders the shared heading area used at the top of dashboard pages.
 * Keeping this markup in one component makes page headers consistent.
 */
import type { ReactNode } from 'react';

interface PageHeadingProps {
  kicker: string;
  title: string;
  description: string;
  extra?: ReactNode;
}

export function PageHeading({
  kicker,
  title,
  description,
  extra,
}: PageHeadingProps) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow">{kicker}</div>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>

      {extra}
    </div>
  );
}
