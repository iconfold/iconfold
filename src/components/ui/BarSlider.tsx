import React from 'react';

interface BarSliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit?: string;
  disabled?: boolean;
  onChange: (value: number) => void;
}

export const BarSlider: React.FC<BarSliderProps> = ({
  id,
  label,
  value,
  min,
  max,
  step,
  unit = 'px',
  disabled = false,
  onChange,
}) => {
  const ratio = Math.min(1, Math.max(0, (value - min) / (max - min)));
  const pct = ratio * 100;

  return (
    <div
      className={`relative flex h-10 w-full items-center justify-between overflow-hidden rounded-full bg-[var(--surface-secondary)] px-3.5 select-none transition-all ${
        disabled ? 'opacity-45 pointer-events-none' : 'hover:brightness-[0.98] dark:hover:brightness-110'
      }`}
    >
      {/* Active progress fill */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 bg-[var(--border)]/65 transition-[width] duration-75"
        style={{ width: `${pct}%` }}
      />

      {/* Crisp vertical indicator handle */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1.5 bottom-1.5 w-[2.5px] -translate-x-1/2 rounded-full bg-[var(--fg)] transition-[left] duration-75"
        style={{ left: `clamp(6px, ${pct}%, calc(100% - 6px))` }}
      />

      <label
        htmlFor={id}
        className="relative z-10 pointer-events-none text-[13px] font-medium text-[var(--fg)]"
      >
        {label}
      </label>

      <span className="relative z-10 pointer-events-none font-mono text-[13px] font-medium text-[var(--fg)] tabular-nums">
        {value} <span className="text-xs font-normal text-[var(--fg-secondary)]">{unit}</span>
      </span>

      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        disabled={disabled}
        aria-label={label}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0 focus-visible:opacity-100 focus-visible:outline-none"
      />
    </div>
  );
};
