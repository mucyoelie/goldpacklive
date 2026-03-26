import { useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { buildCSS } from '../styles/globalStyles';

export default function GlobalStyles() {
  const { dark } = useTheme();
  const styleRef = useRef(null);

  useEffect(() => {
    if (!styleRef.current) {
      const el = document.createElement('style');
      el.id = 'gpl-theme';
      document.head.appendChild(el);
      styleRef.current = el;
    }
    styleRef.current.textContent = buildCSS(dark);
  }, [dark]);

  return null;
}
