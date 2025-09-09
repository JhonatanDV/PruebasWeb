import PasswordValidator from '../components/PasswordValidator';

const ValidContrasena: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="container mx-auto px-4">
        <PasswordValidator />
      </div>
    </div>
  );
};

export default ValidContrasena;