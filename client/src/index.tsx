import React from 'react';
import ReactDOM from 'react-dom/client';
import PortalSelector from './PortalSelector';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <React.StrictMode>
    <PortalSelector />
  </React.StrictMode>
);
