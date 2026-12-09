import keyData from './key.json';
import resultsData from './results.json'
import { useEffect, useState } from "react";
import { OptionComponent } from './components/Option';
import { ResultsComponent } from './components/Results';
import './App.css';

function readStepFromUrl() {
  const step = new URLSearchParams(window.location.search).get("step");
  return step || "1";
}

export function App() {
  const [step, setStep] = useState(readStepFromUrl);

  useEffect(() => {
    const handlePopState = () => {
      setStep(readStepFromUrl());
    };

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  const navigateToStep = (destination: string) => {
    const url = new URL(window.location.href);

    url.searchParams.set("step", destination);

    window.history.pushState({}, "", url);
    setStep(destination);
  };

  const getKeyDataById = (id: string) =>
    keyData.find(item => item.id === id);

  const getResultDataById = (id: string) => 
    resultsData.results.find(item => item.id === id);

  const currentStep = getKeyDataById(step);
  const currentResult = getResultDataById(step);

  if (!currentStep && !currentResult) {
    return (
      <main>
        <h1>You've caught me cleanin'</h1>
      </main>
    );
  }

  if (currentResult) {
    const referencesData = resultsData.references;
    const { common, scientific, quickFacts, learnMore } = currentResult;
    return (
      <ResultsComponent common={common} scientific={scientific} quickFacts={quickFacts} learnMore={learnMore} referencesData = {referencesData} />
    );
  }

  return (
    <div className="container">
      <h1 className="pageTitle libreBaskerville">
        Conifers of Oregon
      </h1>
      <h2 className="subtitle libreBaskerville">What do you see?</h2>
      <div className="options">
        {currentStep && currentStep.options.map(option => (
          <div className="option-wrap" key={option.id}>
            <button
              className="optionButton"
              
              onClick={() => navigateToStep(option.destination)}
            >
              <OptionComponent {...option} />
              
            </button>
            {option.img === "juniper_cones" && <span className='credit'>Image credit: <a href="https://commons.wikimedia.org/wiki/File:Juniper_berries_lush.jpg">Dcrjsr</a>, <a href="https://creativecommons.org/licenses/by/3.0">CC BY 3.0</a>, via Wikimedia Commons</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
