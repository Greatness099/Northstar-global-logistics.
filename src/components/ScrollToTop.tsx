import { useEffect } from 'react';

export default function ScrollToTop() {
  useEffect(() => {
    const onNavigation = () => window.scrollTo(0, 0);
    window.addEventListener('popstate', onNavigation);
    return () => window.removeEventListener('popstate', onNavigation);
  }, []);
  return null;
}
