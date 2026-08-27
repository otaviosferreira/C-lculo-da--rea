import React, { useState } from 'react';
import './App.css';

function App() {
  const [ambiente, setAmbiente] = useState('');
  const [comprimento, setComprimento] = useState('');
  const [largura, setLargura] = useState('');
  const [erro, setErro] = useState('');
  const [resultado, setResultado] = useState(null);

  const handleCalcular = (e) => {
    e.preventDefault();
    setErro('');
    setResultado(null);

    const ambienteFormatado = ambiente.trim();
    const compNum = parseFloat(comprimento.replace(',', '.'));
    const largNum = parseFloat(largura.replace(',', '.'));

    // 1. Validação do nome do ambiente
    if (!ambienteFormatado) {
      setErro('Por favor, informe o nome do ambiente.');
      return;
    }

    // 2. Validação de dados numéricos zerados, negativos ou inválidos
    if (isNaN(compNum) || compNum <= 0) {
      setErro('O comprimento deve ser um valor numérico maior que zero.');
      return;
    }

    if (isNaN(largNum) || largNum <= 0) {
      setErro('A largura deve ser um valor numérico maior que zero.');
      return;
    }

    // 3. Cálculo da Área
    const area = compNum * largNum;

    setResultado({
      ambiente: ambienteFormatado,
      comprimento: compNum,
      largura: largNum,
      area: area.toFixed(2),
    });
  };

  const handleLimpar = () => {
    setAmbiente('');
    setComprimento('');
    setLargura('');
    setErro('');
    setResultado(null);
  };

  return (
    <div className="container">
      <header>
        <span className="institution-tag">Sistema de Orçamentos</span>
        <h1>Cálculo de Área de Ambiente</h1>
        <p>Dimensionamento para instalação de pisos e revestimentos.</p>
      </header>

      <form onSubmit={handleCalcular}>
        <div className="form-group">
          <label htmlFor="ambiente">Nome do Ambiente</label>
          <input
            id="ambiente"
            type="text"
            placeholder="Ex: Sala de Estar, Cozinha"
            value={ambiente}
            onChange={(e) => setAmbiente(e.target.value)}
          />
        </div>

        <div className="dimensions-grid">
          <div className="form-group">
            <label htmlFor="comprimento">Comprimento (m)</label>
            <input
              id="comprimento"
              type="number"
              step="0.01"
              placeholder="Ex: 5.50"
              value={comprimento}
              onChange={(e) => setComprimento(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="largura">Largura (m)</label>
            <input
              id="largura"
              type="number"
              step="0.01"
              placeholder="Ex: 4.00"
              value={largura}
              onChange={(e) => setLargura(e.target.value)}
            />
          </div>
        </div>

        {erro && <span className="error-message">{erro}</span>}

        <div className="button-group">
          <button type="submit" className="btn-primary">
            Calcular área
          </button>
          <button type="button" className="btn-secondary" onClick={handleLimpar}>
            Limpar
          </button>
        </div>
      </form>

      {resultado && (
        <div className="result-card">
          <h2>Orçamento: {resultado.ambiente}</h2>
          <p>
            <strong>Valores informados:</strong> {resultado.comprimento} m (comprimento) × {resultado.largura} m (largura)
          </p>
          <p className="highlight">
            Área Total: {resultado.area} m²
          </p>
        </div>
      )}
    </div>
  );
}

export default App;