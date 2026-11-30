'use client';

import { useEffect, useState } from 'react';

/** Contents list that highlights the section currently being read. */
export function LegalToc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id ?? '');

  useEffect(() => {
    // The current section is the last one whose top has scrolled past a line a quarter of the
    // way down the screen. Recomputed at most once per frame while scrolling.
    let frame = 0;
    function update() {
      frame = 0;
      const line = window.innerHeight * 0.25;
      let current = items[0]?.id ?? '';
      for (const item of items) {
        const element = document.getElementById(item.id);
        if (element && element.getBoundingClientRect().top <= line) current = item.id;
      }
      // At the very bottom, the last section is current even if it never reached the line.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = items[items.length - 1]?.id ?? current;
      }
      setActive(current);
    }
    function onScroll() {
      if (!frame) frame = window.requestAnimationFrame(update);
    }
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [items]);

  return (
    <nav className="legal-toc" aria-label="On this page">
      <p className="legal-toc-title">On this page</p>
      <ol>
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className={
                item.id === active ? 'legal-toc-link legal-toc-link--active' : 'legal-toc-link'
              }
              aria-current={item.id === active ? 'location' : undefined}
              onClick={() => setActive(item.id)}
            >
              <span className="legal-toc-number">{index + 1}.</span>
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
