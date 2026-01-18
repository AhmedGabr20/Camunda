import { useNavigate } from 'react-router-dom';
import { getAuth, logout } from '../services/auth';

const Header = () => {
  const navigate = useNavigate();
  const auth = getAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="header">
      <div>
        <h1>Expense Approval</h1>
        {auth && (
          <p>
            Signed in as <strong>{auth.username}</strong> ({auth.role})
          </p>
        )}
      </div>
      {auth && (
        <button className="secondary" onClick={handleLogout}>
          Log out
        </button>
      )}
    </div>
  );
};

export default Header;
