import { cn } from "@/lib/utils";
import { useRef } from "react";

type OtpInputProps = {
  value: string;
  onChange: (val: string) => void;
  length?: number;
  className?: string;
};

function OtpInput({ value, onChange, length = 6, className }: OtpInputProps) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const chars = (() => {
    const out = value.replace(/\D/g, '').slice(0, length).split('');
    while (out.length < length) out.push('');
    return out;
  })();

  function setAt(i: number, c: string) {
    const next = [...chars];
    next[i] = c;
    onChange(next.join(''));
  }

  function onChangeBox(e: React.ChangeEvent<HTMLInputElement>, i: number) {
    const v = e.target.value.replace(/\D/g, '');
    if (!v) {
      setAt(i, '');
      return;
    }
    setAt(i, v[0]);
    if (i < length - 1) refs.current[i + 1]?.focus();
  }

  function onKeyDown(e: React.KeyboardEvent<HTMLInputElement>, i: number) {
    if (e.key === 'Backspace') {
      if (!chars[i] && i > 0) {
        refs.current[i - 1]?.focus();
        setAt(i - 1, '');
      } else {
        setAt(i, '');
      }
    }
    if (e.key === 'ArrowLeft' && i > 0) refs.current[i - 1]?.focus();
    if (e.key === 'ArrowRight' && i < length - 1) refs.current[i + 1]?.focus();
  }

  return (
    <div className={cn('flex gap-2', className)}>
      {Array.from({ length }).map((_, i) => (
        <input
          key={i}
          ref={(el) => (refs.current[i] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={chars[i] ?? ''}
          onChange={(e) => onChangeBox(e, i)}
          onKeyDown={(e) => onKeyDown(e, i)}
          className="h-12 w-12 border text-center text-lg"
        />
      ))}
    </div>
  );
}