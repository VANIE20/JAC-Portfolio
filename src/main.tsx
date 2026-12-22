import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'framer-motion';
import './styles/index.css';
import { App } from './App';
import { IntroLoader } from './components/ui/IntroLoader';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <IntroLoader>
        <App />
      </IntroLoader>
    </MotionConfig>
  </StrictMode>,
);
