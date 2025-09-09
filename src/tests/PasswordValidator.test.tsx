import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import PasswordValidator from '../components/PasswordValidator';

describe('PasswordValidator', () => {
  test('renderiza el componente con todos los requisitos', () => {
    render(<PasswordValidator />);

    expect(screen.getByText('Validador de Contraseñas')).toBeInTheDocument();
    expect(screen.getByLabelText(/ingresa tu contraseña/i)).toBeInTheDocument();
    expect(screen.getByText('Al menos 8 caracteres')).toBeInTheDocument();
    expect(screen.getByText('Contiene un número')).toBeInTheDocument();
    expect(screen.getByText('Contiene una letra mayúscula')).toBeInTheDocument();
    expect(screen.getByText('Contiene una letra minúscula')).toBeInTheDocument();
  });

  test('actualiza los indicadores correctamente con contraseña parcial', () => {
    render(<PasswordValidator />);

    const passwordInput = screen.getByLabelText(/ingresa tu contraseña/i);

    // Escribir "hola" - solo cumple minúsculas
    fireEvent.change(passwordInput, { target: { value: 'hola' } });

    // Verificar que hay 3 ✗ (longitud, número, mayúscula) y 1 ✓ (minúscula)
    const crosses = screen.getAllByText('✗');
    const checks = screen.getAllByText('✓');

    expect(crosses).toHaveLength(3); // Longitud, número y mayúscula fallan
    expect(checks).toHaveLength(1);  // Solo minúscula pasa
  });

  test('muestra contraseña válida cuando se cumplen todos los requisitos', () => {
    render(<PasswordValidator />);

    const passwordInput = screen.getByLabelText(/ingresa tu contraseña/i);

    // Escribir una contraseña que cumple todos los requisitos
    fireEvent.change(passwordInput, { target: { value: 'Hola1234' } });

    // Verificar que todos los requisitos se cumplen
    const checkmarks = screen.getAllByText('✓');
    expect(checkmarks).toHaveLength(4);

    // Verificar que aparece el mensaje de contraseña válida
    expect(screen.getByText('¡Contraseña válida!')).toBeInTheDocument();
  });

  test('verifica requisito de longitud mínima', () => {
    render(<PasswordValidator />);

    const passwordInput = screen.getByLabelText(/ingresa tu contraseña/i);

    // Contraseña corta
    fireEvent.change(passwordInput, { target: { value: 'Ab1' } });

    // Debe haber al menos una X (longitud no cumplida)
    const crosses = screen.getAllByText('✗');
    expect(crosses.length).toBeGreaterThan(0);

    // Contraseña de 8 caracteres
    fireEvent.change(passwordInput, { target: { value: 'Abcdef12' } });
    const checkmarks = screen.getAllByText('✓');
    expect(checkmarks.length).toBeGreaterThan(0); // Al menos un requisito cumplido
  });

  test('verifica requisito de número', () => {
    render(<PasswordValidator />);

    const passwordInput = screen.getByLabelText(/ingresa tu contraseña/i);

    // Sin número
    fireEvent.change(passwordInput, { target: { value: 'Abcdefgh' } });
    // Verificar que el requisito de número no se cumple (habrá al menos una X)
    const crosses = screen.getAllByText('✗');
    expect(crosses.length).toBeGreaterThan(0);

    // Con número
    fireEvent.change(passwordInput, { target: { value: 'Abcdefg1' } });
    const checkmarks = screen.getAllByText('✓');
    expect(checkmarks.length).toBeGreaterThan(0);
  });

  test('verifica cada requisito específicamente', () => {
    render(<PasswordValidator />);

    const passwordInput = screen.getByLabelText(/ingresa tu contraseña/i);

    // Probar con "abc" - solo minúsculas
    fireEvent.change(passwordInput, { target: { value: 'abc' } });

    // Buscar específicamente el texto del requisito de minúsculas
    const lowercaseRequirement = screen.getByText('Contiene una letra minúscula').closest('li');
    expect(lowercaseRequirement).toHaveClass('text-green-600');

    // Buscar específicamente el texto del requisito de longitud
    const lengthRequirement = screen.getByText('Al menos 8 caracteres').closest('li');
    expect(lengthRequirement).toHaveClass('text-red-600');
  });
});