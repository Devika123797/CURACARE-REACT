import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Sets the tab title and body class, and scrolls like a normal page load
export default function usePage(title, bodyClass) {
  const { hash, key } = useLocation();

  useEffect(() => {
    document.title = title;
    document.body.className = bodyClass;
    const target = hash && document.getElementById(hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [title, bodyClass, hash, key]);
}
