import { useEffect, useState } from 'react';

// Scroll progress bar only; the floating WhatsApp bubble was removed site-wide.
export default function FloatingActions() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        setProgress(max > 0 ? Math.min(1, scrollY / max) : 0);
        document.documentElement.toggleAttribute('data-scrolled', scrollY > 24);
      });
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('resize', onScroll);
    return () => { removeEventListener('scroll', onScroll); removeEventListener('resize', onScroll); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div className="scroll-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
  );
}
