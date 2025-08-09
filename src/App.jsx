import { useState } from 'react';
import './App.css'; // Mantenha este arquivo de CSS ou crie um novo

function App() {
  const [altura, setAltura] = useState('');
  const [peso, setPeso] = useState('');
  const [imc, setImc] = useState(null);
  const [classificacao, setClassificacao] = useState('');

  const calcularImc = () => {
    // Validação para garantir que os campos não estão vazios
    if (!altura || !peso) {
      alert('Por favor, preencha altura e peso.');
      return;
    }

    // Calcula o IMC com a fórmula: peso / (altura * altura)
    // Converte a altura de cm para metros
    const alturaMetros = altura / 100;
    const imcCalculado = peso / (alturaMetros * alturaMetros);
    setImc(imcCalculado.toFixed(2)); // Arredonda para 2 casas decimais
    
    // Classifica o IMC
    if (imcCalculado < 18.5) {
      setClassificacao('Magreza');
    } else if (imcCalculado >= 18.5 && imcCalculado <= 24.9) {
      setClassificacao('Normal');
    } else if (imcCalculado >= 25 && imcCalculado <= 29.9) {
      setClassificacao('Sobrepeso');
    } else if (imcCalculado >= 30 && imcCalculado <= 39.9) {
      setClassificacao('Obesidade');
    } else {
      setClassificacao('Obesidade Grave');
    }
  };

  return (
    <div className="container">
      <h1>Calculadora de IMC</h1>
      <div className="input-group">
        <label>Altura (cm):</label>
        <input
          type="number"
          value={altura}
          onChange={(e) => setAltura(e.target.value)}
        />
      </div>
      <div className="input-group">
        <label>Peso (kg):</label>
        <input
          type="number"
          value={peso}
          onChange={(e) => setPeso(e.target.value)}
        />
      </div>
      <button onClick={calcularImc}>Calcular</button>

      {/* Renderiza o resultado somente se o IMC foi calculado */}
      {imc && (
        <div className="resultado">
          <h2>Seu IMC é: {imc}</h2>
          <h3>Classificação: {classificacao}</h3>
        </div>
      )}
    </div>
  );
}

export default App;
