import React, { useState } from 'react';

const UnitConverter: React.FC = () => {
  const [celsius, setCelsius] = useState<string>('');
  const [fahrenheit, setFahrenheit] = useState<string>('');

  const convertToFahrenheit = () => {
    const celsiusValue = parseFloat(celsius);
    if (!isNaN(celsiusValue)) {
      const fahrenheitValue = (celsiusValue * 1.8) + 32;
      setFahrenheit(fahrenheitValue.toFixed(2));
    } else {
      setFahrenheit('');
    }
  };

  const handleCelsiusChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCelsius(e.target.value);
  };

  const clearValues = () => {
    setCelsius('');
    setFahrenheit('');
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Conversor de Temperatura</h2>

      <div className="space-y-4">
        <div>
          <label htmlFor="celsius-input" className="block text-sm font-medium text-gray-700 mb-2">
            Celsius (°C):
          </label>
          <input
            id="celsius-input"
            type="number"
            value={celsius}
            onChange={handleCelsiusChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Ej: 25"
            step="0.1"
          />
        </div>

        <div>
          <label htmlFor="fahrenheit-input" className="block text-sm font-medium text-gray-700 mb-2">
            Fahrenheit (°F):
          </label>
          <input
            id="fahrenheit-input"
            type="text"
            value={fahrenheit}
            readOnly
            className="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50"
            placeholder="Resultado aparecerá aquí"
          />
        </div>

        <div className="flex space-x-2">
          <button
            onClick={convertToFahrenheit}
            className="flex-1 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
          >
            Convertir
          </button>
          <button
            onClick={clearValues}
            className="flex-1 bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-4 rounded"
          >
            Limpiar
          </button>
        </div>
      </div>
    </div>
  );
};

export default UnitConverter;