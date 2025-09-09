import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import MultiplicationTable from '../components/MultiplicationTable';

describe('MultiplicationTable', () => {
  test('renderiza el título y los controles', () => {
    render(<MultiplicationTable />);

    expect(screen.getByText('Tabla de Multiplicar')).toBeInTheDocument();
    expect(screen.getByLabelText(/ingresa un número/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /generar tabla/i })).toBeInTheDocument();
  });

  test('genera la tabla de multiplicar correcta cuando se ingresa un número', () => {
    render(<MultiplicationTable />);

    const input = screen.getByLabelText(/ingresa un número/i);
    const button = screen.getByRole('button', { name: /generar tabla/i });

    // Ingresar el número 5
    fireEvent.change(input, { target: { value: '5' } });
    fireEvent.click(button);

    // Verificar que aparece el título de la tabla
    expect(screen.getByText('Tabla del 5')).toBeInTheDocument();

    // Verificar algunos resultados específicos
    expect(screen.getByText('5 x 1 = 5')).toBeInTheDocument();
    expect(screen.getByText('5 x 5 = 25')).toBeInTheDocument();
    expect(screen.getByText('5 x 10 = 50')).toBeInTheDocument();
  });

  test('actualiza la tabla cuando se cambia el número', () => {
    render(<MultiplicationTable />);

    const input = screen.getByLabelText(/ingresa un número/i);
    const button = screen.getByRole('button', { name: /generar tabla/i });

    // Primero generar tabla del 3
    fireEvent.change(input, { target: { value: '3' } });
    fireEvent.click(button);

    expect(screen.getByText('3 x 1 = 3')).toBeInTheDocument();
    expect(screen.getByText('3 x 10 = 30')).toBeInTheDocument();

    // Cambiar a tabla del 7
    fireEvent.change(input, { target: { value: '7' } });
    fireEvent.click(button);

    expect(screen.getByText('Tabla del 7')).toBeInTheDocument();
    expect(screen.getByText('7 x 1 = 7')).toBeInTheDocument();
    expect(screen.getByText('7 x 10 = 70')).toBeInTheDocument();
  });

  test('el botón está deshabilitado cuando el número es 0 o negativo', () => {
    render(<MultiplicationTable />);

    const input = screen.getByLabelText(/ingresa un número/i);
    const button = screen.getByRole('button', { name: /generar tabla/i });

    // Con valor 0
    fireEvent.change(input, { target: { value: '0' } });
    expect(button).toBeDisabled();

    // Con valor negativo
    fireEvent.change(input, { target: { value: '-5' } });
    expect(button).toBeDisabled();

    // Con valor positivo
    fireEvent.change(input, { target: { value: '5' } });
    expect(button).not.toBeDisabled();
  });
});