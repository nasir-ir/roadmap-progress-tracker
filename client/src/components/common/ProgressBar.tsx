interface ProgressBarProps {
  value: number;
  className?: string;
}

export function ProgressBar({ value, className = '' }: ProgressBarProps) {
  const safeValue = Math.min(100, Math.max(0, value));
  return (
    <div className={`progress-track ${className}`} role="progressbar"
      aria-valuenow={safeValue} aria-valuemin={0} aria-valuemax={100}>
      <div className="progress-fill" style={{ width: `${safeValue}%` }} />
    </div>
  );
}
