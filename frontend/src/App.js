import React, { useState } from 'react';
import InputForm from './components/InputForm';
import ResultDisplay from './components/ResultDisplay';

function App() {
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleResult = (aiResult) => {
    setResult(aiResult);
    setError('');
  };

  const handleLoading = (isLoading) => {
    setLoading(isLoading);
  };

  const handleError = (errorMessage) => {
    setError(errorMessage);
    setResult('');
  };

  const resetForm = () => {
    setResult('');
    setError('');
    setLoading(false);
  };

  return (
    <div className="App">
      <header className="app-header">
        <h1>Opportunity Cost – Decision Maker</h1>
        <p>Make better life decisions by analyzing opportunity costs with AI</p>
      </header>

      <main className="main-content">
        <InputForm 
          onResult={handleResult}
          onLoading={handleLoading}
          onError={handleError}
          onReset={resetForm}
        />
        
        {loading && (
          <div className="loading">
            <p>Analyzing your options... This may take a few moments.</p>
          </div>
        )}
        
        {error && (
          <div className="error">
            <p>⚠️ {error}</p>
          </div>
        )}
        
        {result && !loading && (
          <ResultDisplay result={result} onReset={resetForm} />
        )}
      </main>
    </div>
  );
}

export default App;