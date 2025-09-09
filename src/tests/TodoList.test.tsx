import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import TodoList from '../components/TodoList';

describe('TodoList', () => {
  test('renderiza el componente con input y botón agregar', () => {
    render(<TodoList />);

    expect(screen.getByText('Lista de Tareas')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/escribe una nueva tarea/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /agregar/i })).toBeInTheDocument();
  });

  test('muestra mensaje cuando no hay tareas', () => {
    render(<TodoList />);

    expect(screen.getByText('No hay tareas. ¡Agrega una nueva!')).toBeInTheDocument();
    expect(screen.getByText('Total: 0 tareas')).toBeInTheDocument();
  });

  test('agrega una nueva tarea cuando se escribe y se hace clic en agregar', () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText(/escribe una nueva tarea/i);
    const addButton = screen.getByRole('button', { name: /agregar/i });

    fireEvent.change(input, { target: { value: 'Comprar pan' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Comprar pan')).toBeInTheDocument();
    expect(screen.getByText('Total: 1 tarea')).toBeInTheDocument();
    expect(input).toHaveValue(''); // Input se limpia después de agregar
  });

  test('agrega tarea al presionar Enter', () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText(/escribe una nueva tarea/i);

    fireEvent.change(input, { target: { value: 'Estudiar React' } });
    fireEvent.keyPress(input, { key: 'Enter', code: 'Enter', charCode: 13 });

    expect(screen.getByText('Estudiar React')).toBeInTheDocument();
  });

  test('elimina una tarea cuando se hace clic en el botón eliminar', () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText(/escribe una nueva tarea/i);
    const addButton = screen.getByRole('button', { name: /agregar/i });

    // Agregar una tarea
    fireEvent.change(input, { target: { value: 'Tarea a eliminar' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Tarea a eliminar')).toBeInTheDocument();

    // Eliminar la tarea
    const deleteButton = screen.getByRole('button', { name: /eliminar/i });
    fireEvent.click(deleteButton);

    expect(screen.queryByText('Tarea a eliminar')).not.toBeInTheDocument();
    expect(screen.getByText('No hay tareas. ¡Agrega una nueva!')).toBeInTheDocument();
  });

  test('marca y desmarca tareas como completadas', () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText(/escribe una nueva tarea/i);
    const addButton = screen.getByRole('button', { name: /agregar/i });

    // Agregar una tarea
    fireEvent.change(input, { target: { value: 'Tarea completable' } });
    fireEvent.click(addButton);

    const checkbox = screen.getByRole('checkbox');
    const taskText = screen.getByText('Tarea completable');

    // Marcar como completada
    fireEvent.click(checkbox);
    expect(checkbox).toBeChecked();
    expect(taskText).toHaveClass('line-through');

    // Desmarcar
    fireEvent.click(checkbox);
    expect(checkbox).not.toBeChecked();
    expect(taskText).not.toHaveClass('line-through');
  });

  test('no agrega tareas vacías o solo con espacios', () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText(/escribe una nueva tarea/i);
    const addButton = screen.getByRole('button', { name: /agregar/i });

    // Intentar agregar tarea vacía
    fireEvent.change(input, { target: { value: '' } });
    fireEvent.click(addButton);

    expect(screen.getByText('No hay tareas. ¡Agrega una nueva!')).toBeInTheDocument();

    // Intentar agregar solo espacios
    fireEvent.change(input, { target: { value: '   ' } });
    fireEvent.click(addButton);

    expect(screen.getByText('No hay tareas. ¡Agrega una nueva!')).toBeInTheDocument();
  });

  test('muestra el conteo correcto de tareas completadas', () => {
    render(<TodoList />);

    const input = screen.getByPlaceholderText(/escribe una nueva tarea/i);
    const addButton = screen.getByRole('button', { name: /agregar/i });

    // Agregar dos tareas
    fireEvent.change(input, { target: { value: 'Tarea 1' } });
    fireEvent.click(addButton);

    fireEvent.change(input, { target: { value: 'Tarea 2' } });
    fireEvent.click(addButton);

    expect(screen.getByText('Total: 2 tareas')).toBeInTheDocument();

    // Completar una tarea
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);

    expect(screen.getByText('Total: 2 tareas (1 completada)')).toBeInTheDocument();
  });
});