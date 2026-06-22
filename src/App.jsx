import React, { useState } from 'react';
import './App.css';
import InputForm from './components/InputForm';
import ScriptOutput from './components/ScriptOutput';
import { generateScript } from './utils/generatorEngine';

function App() {
  const [scriptSections, setScriptSections] = useState([]);
  const [currentInputData, setCurrentInputData] = useState(null);

  const handleGenerate = (formData) => {
    setCurrentInputData(formData);
    const generated = generateScript(formData);
    setScriptSections(generated);
  };

  return (
    <div className="app-container">
      <h1 className="header-title">REAL ESTATE AI SCRIPT HUD</h1>
      
      <div>
        <InputForm onGenerate={handleGenerate} />
      </div>

      <div>
        <ScriptOutput 
          scriptSections={scriptSections} 
          setScriptSections={setScriptSections}
          inputData={currentInputData}
          onGenerateNew={handleGenerate}
        />
      </div>
    </div>
  );
}

export default App;
