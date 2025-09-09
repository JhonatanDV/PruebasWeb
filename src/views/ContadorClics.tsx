import ClickCounter from '../components/ClickCounter';

const ContadorClics: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <ClickCounter />
      </div>
    </div>
  );
};

export default ContadorClics;