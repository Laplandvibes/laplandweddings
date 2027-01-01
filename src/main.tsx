import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import './shared/uusiIlme/fontti.css';
import './shared/uusiIlme/osat.css';
import './weddings.css';
import App from './App.tsx';
import { pidaYksikotKoossa } from './shared/yksikotKoossa';

// "2 h 44 min", "klo 17–18.30" ja "36 päivää" pysyvät yhdellä rivillä joka sivulla ja kielellä.
pidaYksikotKoossa();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
