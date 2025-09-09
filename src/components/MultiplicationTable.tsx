import React, { useState } from 'react';

interface MultiplicationResult {
  multiplier: number;
  result: number;
}

const MultiplicationTable: React.FC = () => {
  const [number, setNumber] = useState<number>(0);
  const [results, setResults] = useState<MultiplicationResult[]>([]);
  const [showTable, setShowTable] = useState<boolean>(false);

  const generateTable = () => {
    if (number > 0) {
      const newResults: MultiplicationResult[] = [];
      for (let i = 1; i <= 10; i++) {
        newResults.push({
          multiplier: i,
          result: number * i
        });
      }
      setResults(newResults);
      setShowTable(true);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    setNumber(value);
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Tabla de Multiplicar</h2>

      <div className="mb-4">
        <label htmlFor="number-input" className="block text-sm font-medium text-gray-700 mb-2">
          Ingresa un número:
        </label>
        <input
          id="number-input"
          type="number"
          value={number || ''}
          onChange={handleInputChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Ej: 5"
          min="1"
        />
      </div>

      <button
        onClick={generateTable}
        className="w-full bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
        disabled={number <= 0}
      >
        Generar Tabla
      </button>

      {showTable && results.length > 0 && (
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-3">Tabla del {number}</h3>
          <div className="space-y-2">
            {results.map((item) => (
              <div
                key={item.multiplier}
                className="flex justify-between items-center p-2 bg-gray-50 rounded"
              >
                <span>{number} x {item.multiplier} = {item.result}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default MultiplicationTable;