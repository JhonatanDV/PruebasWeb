import React, { useState, useEffect } from 'react';

const ClickCounter: React.FC = () => {
  const [count, setCount] = useState<number>(() => {
    const savedCount = localStorage.getItem('clickCounter');
    return savedCount ? parseInt(savedCount, 10) : 0;
  });

  // Guardar en localStorage cada vez que cambie el contador
  useEffect(() => {
    localStorage.setItem('clickCounter', count.toString());
  }, [count]);

  const incrementCounter = () => {
    setCount(prevCount => prevCount + 1);
  };

  const resetCounter = () => {
    setCount(0);
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Contador de Clics</h2>

      <div className="text-center mb-6">
        <div className="text-6xl font-bold text-blue-600 mb-2">
          {count}
        </div>
        <p className="text-gray-600">
          {count === 1 ? 'clic' : 'clics'}
        </p>
      </div>

      <div className="flex space-x-2">
        <button
          onClick={incrementCounter}
          className="flex-1 bg-blue-500 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded text-lg"
        >
          Hacer Clic
        </button>
        <button
          onClick={resetCounter}
          className="flex-1 bg-red-500 hover:bg-red-700 text-white font-bold py-3 px-4 rounded text-lg"
        >
          Reiniciar
        </button>
      </div>

      <div className="mt-4 text-sm text-gray-500 text-center">
        El contador se guarda automáticamente y persiste al recargar la página.
      </div>
    </div>
  );
};

export default ClickCounter;