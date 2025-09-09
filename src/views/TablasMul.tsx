import MultiplicationTable from '../components/MultiplicationTable';

const TablasMul: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <MultiplicationTable />
      </div>
    </div>
  );
};

export default TablasMul;