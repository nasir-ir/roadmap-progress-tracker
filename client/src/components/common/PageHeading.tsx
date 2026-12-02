interface PageHeadingProps {
  kicker: string;
  title: string;
  description: string;
  extra?: React.ReactNode;
}

export function PageHeading({ kicker, title, description, extra }: PageHeadingProps) {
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
