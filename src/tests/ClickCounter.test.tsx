import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ClickCounter from '../components/ClickCounter';

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock as any;

describe('ClickCounter', () => {
  beforeEach(() => {
    // Limpiar mocks antes de cada test
    localStorageMock.getItem.mockClear();
    localStorageMock.setItem.mockClear();
  });

  test('renderiza el contador iniciando en 0 si no hay valor en localStorage', () => {
    localStorageMock.getItem.mockReturnValue(null);

    render(<ClickCounter />);

    expect(screen.getByText('0')).toBeInTheDocument();
    expect(screen.getByText('clics')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /hacer clic/i })).toBeInTheDocument();
  });

  test('incrementa el contador al hacer clic en el botón', () => {
    localStorageMock.getItem.mockReturnValue(null);

    render(<ClickCounter />);

    const button = screen.getByRole('button', { name: /hacer clic/i });

    // Hacer clic una vez
    fireEvent.click(button);
    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('clic')).toBeInTheDocument(); // Singular

    // Hacer clic otra vez
    fireEvent.click(button);
    expect(screen.getByText('2')).toBeInTheDocument();
    expect(screen.getByText('clics')).toBeInTheDocument(); // Plural
  });

  test('guarda el valor en localStorage al hacer clic', () => {
    localStorageMock.getItem.mockReturnValue(null);

    render(<ClickCounter />);

    const button = screen.getByRole('button', { name: /hacer clic/i });

    fireEvent.click(button);

    // Verificar que se llamó setItem con el valor correcto
    expect(localStorageMock.setItem).toHaveBeenCalledWith('clickCounter', '1');
  });

  test('carga el valor guardado de localStorage al renderizar', () => {
    localStorageMock.getItem.mockReturnValue('5');

    render(<ClickCounter />);

    expect(screen.getByText('5')).toBeInTheDocument();
    expect(localStorageMock.getItem).toHaveBeenCalledWith('clickCounter');
  });

  test('reinicia el contador al presionar el botón reiniciar', () => {
    localStorageMock.getItem.mockReturnValue('10');

    render(<ClickCounter />);

    expect(screen.getByText('10')).toBeInTheDocument();

    const resetButton = screen.getByRole('button', { name: /reiniciar/i });
    fireEvent.click(resetButton);

    expect(screen.getByText('0')).toBeInTheDocument();
    expect(localStorageMock.setItem).toHaveBeenCalledWith('clickCounter', '0');
  });
});