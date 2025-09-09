import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import UnitConverter from '../components/UnitConverter';

describe('UnitConverter', () => {
  test('renderiza el formulario correctamente', () => {
    render(<UnitConverter />);

    expect(screen.getByText('Conversor de Temperatura')).toBeInTheDocument();
    expect(screen.getByLabelText(/celsius/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/fahrenheit/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /convertir/i })).toBeInTheDocument();
  });

  test('convierte 0°C a 32°F correctamente', () => {
    render(<UnitConverter />);

    const celsiusInput = screen.getByLabelText(/celsius/i);
    const fahrenheitInput = screen.getByLabelText(/fahrenheit/i);
    const convertButton = screen.getByRole('button', { name: /convertir/i });

    fireEvent.change(celsiusInput, { target: { value: '0' } });
    fireEvent.click(convertButton);

    expect(fahrenheitInput).toHaveValue('32.00');
  });

  test('convierte valores negativos correctamente (-40°C = -40°F)', () => {
    render(<UnitConverter />);

    const celsiusInput = screen.getByLabelText(/celsius/i);
    const fahrenheitInput = screen.getByLabelText(/fahrenheit/i);
    const convertButton = screen.getByRole('button', { name: /convertir/i });

    fireEvent.change(celsiusInput, { target: { value: '-40' } });
    fireEvent.click(convertButton);

    expect(fahrenheitInput).toHaveValue('-40.00');
  });

  test('convierte 100°C a 212°F correctamente', () => {
    render(<UnitConverter />);

    const celsiusInput = screen.getByLabelText(/celsius/i);
    const fahrenheitInput = screen.getByLabelText(/fahrenheit/i);
    const convertButton = screen.getByRole('button', { name: /convertir/i });

    fireEvent.change(celsiusInput, { target: { value: '100' } });
    fireEvent.click(convertButton);

    expect(fahrenheitInput).toHaveValue('212.00');
  });

  test('limpia los valores cuando se presiona el botón limpiar', () => {
    render(<UnitConverter />);

    const celsiusInput = screen.getByLabelText(/celsius/i);
    const fahrenheitInput = screen.getByLabelText(/fahrenheit/i);
    const convertButton = screen.getByRole('button', { name: /convertir/i });
    const clearButton = screen.getByRole('button', { name: /limpiar/i });

    // Convertir un valor
    fireEvent.change(celsiusInput, { target: { value: '25' } });
    fireEvent.click(convertButton);

    expect(fahrenheitInput).toHaveValue('77.00');

    // Limpiar - Para input type="number", el valor vacío se interpreta como null
    fireEvent.click(clearButton);

    // Verificar que los inputs están vacíos
    expect((celsiusInput as HTMLInputElement).value).toBe(''); // Verificar directamente la propiedad value
    expect(fahrenheitInput).toHaveValue('');
  });

  test('maneja valores no numéricos correctamente', () => {
    render(<UnitConverter />);

    const celsiusInput = screen.getByLabelText(/celsius/i);
    const fahrenheitInput = screen.getByLabelText(/fahrenheit/i);
    const convertButton = screen.getByRole('button', { name: /convertir/i });

    // Ingresar texto no numérico
    fireEvent.change(celsiusInput, { target: { value: 'abc' } });
    fireEvent.click(convertButton);

    // El resultado debe estar vacío cuando el input no es numérico
    expect(fahrenheitInput).toHaveValue('');
  });

  test('convierte valores decimales correctamente', () => {
    render(<UnitConverter />);

    const celsiusInput = screen.getByLabelText(/celsius/i);
    const fahrenheitInput = screen.getByLabelText(/fahrenheit/i);
    const convertButton = screen.getByRole('button', { name: /convertir/i });

    fireEvent.change(celsiusInput, { target: { value: '25.5' } });
    fireEvent.click(convertButton);

    // 25.5 * 1.8 + 32 = 77.9
    expect(fahrenheitInput).toHaveValue('77.90');
  });
});