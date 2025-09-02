import React from 'react';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Barbería "Corte Clásico"</h1>
      <p>Sistema de agendamiento de citas</p>
      <form>
        <input type="text" placeholder="Nombre" />
        <select>
          <option value="">Selecciona un servicio</option>
          <option value="corte">Corte de cabello</option>
          <option value="barba">Arreglo de barba</option>
        </select>
        <button type="submit">Agendar cita</button>
      </form>
    </div>
  );
}

export default App;