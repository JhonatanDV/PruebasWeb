import TodoList from '../components/TodoList';

const ListaTareas: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <TodoList />
      </div>
    </div>
  );
};

export default ListaTareas;