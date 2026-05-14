import { useEffect, useMemo, useState } from 'react';

function getNumericParts(value: string) {
  const numeric = parseFloat(value.replace(/[^0-9.]/g, ''));
  if (Number.isNaN(numeric)) {
    return null;
  }
  const prefix = value.match(/^[^0-9]*/)?.[0] ?? '';
  const suffix = value.match(/[^0-9.]+$/)?.[0] ?? '';
  const decimals = value.includes('.') ? value.split('.')[1]?.length ?? 0 : 0;
  return { numeric, prefix, suffix, decimals };
}

export function AnimatedCounter({ value }: { value: string }) {
  const parsed = useMemo(() => getNumericParts(value), [value]);
  const [display, setDisplay] = useState(parsed?.numeric ?? 0);

  useEffect(() => {
    if (!parsed) {
      return;
    }

    const target = parsed;

    const duration = 1200;
    const startedAt = performance.now();
    let frame = 0;

    function tick(now: number) {
      const progress = Math.min((now - startedAt) / duration, 1);
      setDisplay(target.numeric * progress);
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    }

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [parsed]);

  if (!parsed) {
    return <>{value}</>;
  }

  return (
    <>
      {parsed.prefix}
      {display.toFixed(parsed.decimals)}
      {parsed.suffix}
    </>
  );
}
