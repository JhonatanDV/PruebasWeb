import React, { useState, useEffect } from 'react';

interface PasswordRequirement {
  id: string;
  text: string;
  met: boolean;
}

const PasswordValidator: React.FC = () => {
  const [password, setPassword] = useState<string>('');
  const [requirements, setRequirements] = useState<PasswordRequirement[]>([
    { id: 'length', text: 'Al menos 8 caracteres', met: false },
    { id: 'number', text: 'Contiene un número', met: false },
    { id: 'uppercase', text: 'Contiene una letra mayúscula', met: false },
    { id: 'lowercase', text: 'Contiene una letra minúscula', met: false }
  ]);

  const validatePassword = (pwd: string) => {
    const newRequirements = requirements.map(req => {
      switch (req.id) {
        case 'length':
          return { ...req, met: pwd.length >= 8 };
        case 'number':
          return { ...req, met: /\d/.test(pwd) };
        case 'uppercase':
          return { ...req, met: /[A-Z]/.test(pwd) };
        case 'lowercase':
          return { ...req, met: /[a-z]/.test(pwd) };
        default:
          return req;
      }
    });
    setRequirements(newRequirements);
  };

  useEffect(() => {
    validatePassword(password);
  }, [password]);

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
  };

  const allRequirementsMet = requirements.every(req => req.met);

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Validador de Contraseñas</h2>

      <div className="mb-4">
        <label htmlFor="password-input" className="block text-sm font-medium text-gray-700 mb-2">
          Ingresa tu contraseña:
        </label>
        <input
          id="password-input"
          type="password"
          value={password}
          onChange={handlePasswordChange}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Escribe tu contraseña"
        />
      </div>

      <div className="mb-4">
        <h3 className="text-lg font-semibold mb-2">Requisitos:</h3>
        <ul className="space-y-2">
          {requirements.map((req) => (
            <li
              key={req.id}
              className={`flex items-center space-x-2 ${
                req.met ? 'text-green-600' : 'text-red-600'
              }`}
            >
              <span className="text-lg">
                {req.met ? '✓' : '✗'}
              </span>
              <span>{req.text}</span>
            </li>
          ))}
        </ul>
      </div>

      {allRequirementsMet && password.length > 0 && (
        <div className="p-3 bg-green-100 border border-green-400 text-green-700 rounded">
          <strong>¡Contraseña válida!</strong>
        </div>
      )}
    </div>
  );
};

export default PasswordValidator;