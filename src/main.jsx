import { StrictMode, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import './preview';

// Sections render after the page loads, so jump to the #anchor ourselves.
function Page({ children }) {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView();
  }, []);
  return children;
}

export function mount(element) {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Page>{element}</Page>
    </StrictMode>,
  );
}
