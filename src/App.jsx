import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import Home from './components/Home';
import Policy from './components/Policy';
import ScrollToTop from './components/ScrollToTop';

function TitleUpdater() {
  const { language, t } = useLanguage();

  useEffect(() => {
    const titles = {
      es: "BonApp — De la capacitación a la mejora",
      en: "BonApp — From training to improvement",
      fr: "BonApp — De la formation à l'amélioration",
      pt: "BonApp — Do treinamento à melhoria"
    };
    document.title = t(titles);
  }, [language, t]);

  return null;
}

function App() {
  return (
    <LanguageProvider>
      <Router>
        <ScrollToTop />
        <TitleUpdater />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/policy" element={<Policy />} />
        </Routes>
      </Router>
    </LanguageProvider>
  );
}



export default App;

