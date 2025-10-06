import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { BrowserRouter } from 'react-router-dom';
import "./translate/index.ts";
import { I18nextProvider } from 'react-i18next';
import translate from './translate/index.ts';
import { QueryClientProvider } from '@tanstack/react-query';
import { client } from './myGallery/app_services/react-query/index.ts';

createRoot(document.getElementById('root')!).render(
    <I18nextProvider i18n={translate}> 
      <QueryClientProvider client={client}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </QueryClientProvider>
    </I18nextProvider>
);
