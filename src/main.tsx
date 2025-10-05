import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { BrowserRouter } from 'react-router-dom';
import "./translate/index.ts";
import { I18nextProvider } from 'react-i18next';
import translate from './translate/index.ts';

createRoot(document.getElementById('root')!).render(
    <I18nextProvider i18n={translate}> 
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </I18nextProvider>
);
