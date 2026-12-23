import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { PreferencesProvider } from './Preferences.jsx';
import '@fontsource-variable/dm-sans';
import '@fontsource-variable/bodoni-moda';
import '@fontsource-variable/bodoni-moda/wght-italic.css';
import './style.css';
import './welcome.css';
import './landscape.css';

createRoot(document.getElementById('root')).render(
  <React.StrictMode><PreferencesProvider><App/></PreferencesProvider></React.StrictMode>
);
