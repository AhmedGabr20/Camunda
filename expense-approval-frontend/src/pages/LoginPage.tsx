import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { login, UserRole } from '../services/auth';

const LoginPage = () => {
  const [role, setRole] = useState<UserRole>('EMPLOYEE');
  const navigate = useNavigate();

  const handleLogin = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    login(role);
    navigate('/dashboard');
  };

  return (
    <div className="container">
      <div className="card">
        <h1>Expense Approval Login</h1>
        <p>Select your role to continue.</p>
        <form onSubmit={handleLogin}>
          <label>
            Role
            <select value={role} onChange={(event) => setRole(event.target.value as UserRole)}>
              <option value="EMPLOYEE">Employee</option>
              <option value="MANAGER">Manager</option>
              <option value="SENIOR_MANAGER">Senior Manager</option>
            </select>
          </label>
          <button type="submit">Enter</button>
        </form>
      </div>
    </div>
  );
};

export default LoginPage;
