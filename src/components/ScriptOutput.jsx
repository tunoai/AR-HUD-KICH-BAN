import React from 'react';
import { Terminal, RefreshCcw, Copy, Layers } from 'lucide-react';
import { generateSameScriptDifferentHUD } from '../utils/generatorEngine';

const ScriptOutput = ({ scriptSections, setScriptSections, inputData, onGenerateNew }) => {
  if (!scriptSections || scriptSections.length === 0) {
    return (
      <div className="glass-panel empty-state">
        <Terminal size={64} />
        <h3 style={{ fontFamily: 'Orbitron, sans-serif', color: 'var(--cyan-glow)' }}>AWAITING INPUT</h3>
        <p>Hệ thống đang chờ dữ liệu để khởi tạo kịch bản...</p>
      </div>
    );
  }

  const handleSameScript = () => {
    const newSections = generateSameScriptDifferentHUD(scriptSections);
    setScriptSections(newSections);
  };

  const handleCopyPrompt = (promptText) => {
    navigator.clipboard.writeText(promptText);
    alert('Đã copy Prompt!');
  };

  return (
    <div className="glass-panel">
      <h2 style={{ color: 'var(--gold-glow)', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <Terminal size={24} /> KẾT QUẢ KỊCH BẢN
      </h2>

      {scriptSections.map((section) => (
        <div key={section.id} className="script-section">
          <h3 className="section-title">{section.title}</h3>
          
          <div className="cyber-table-container">
            <table className="cyber-table">
              <thead>
                <tr>
                  <th>Thời gian</th>
                  <th>Vị trí MC</th>
                  <th>Hành động MC</th>
                  <th>Thoại MC</th>
                  <th>HUD Xuất Hiện</th>
                </tr>
              </thead>
              <tbody>
                {section.timeline.map((item, idx) => (
                  <tr key={idx}>
                    <td style={{ color: 'var(--cyan-glow)', fontWeight: 'bold' }}>{item.time}</td>
                    <td>{item.pos}</td>
                    <td>{item.action}</td>
                    <td style={{ fontStyle: 'italic', color: '#e2e8f0' }}>"{item.dialog}"</td>
                    <td>
                      {item.hud.split(', ').map((hudItem, i) => (
                        <span key={i} className="hud-badge">{hudItem}</span>
                      ))}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="prompt-box">
            <h4><Layers size={18} style={{ display: 'inline', marginRight: '0.5rem' }} /> PROMPT GENERATOR</h4>
            <div className="prompt-content">
              {section.prompt}
            </div>
            <button 
              className="cyber-button gold" 
              style={{ padding: '0.5rem', width: 'auto', position: 'absolute', top: '1rem', right: '1rem', fontSize: '0.8rem' }}
              onClick={() => handleCopyPrompt(section.prompt)}
            >
              <Copy size={16} /> COPY
            </button>
          </div>
        </div>
      ))}

      <div className="action-bar">
        <button className="cyber-button" onClick={() => onGenerateNew(inputData)}>
          <RefreshCcw size={20} /> GENERATE ANOTHER VERSION
        </button>
        <button className="cyber-button gold" onClick={handleSameScript}>
          <Layers size={20} /> SAME SCRIPT DIFFERENT HUD
        </button>
      </div>
    </div>
  );
};

export default ScriptOutput;
