import { Navigate, Route, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import LoginPage from './pages/LoginPage';
import EmployeeDashboard from './pages/EmployeeDashboard';
import ManagerDashboard from './pages/ManagerDashboard';
import RevisePage from './pages/RevisePage';
import { getAuth } from './services/auth';

const App = () => {
  const auth = getAuth();

  const renderDashboard = () => {
    if (!auth) {
      return <Navigate to="/" replace />;
    }
    if (auth.role === 'EMPLOYEE') {
      return <EmployeeDashboard />;
    }
    return <ManagerDashboard />;
  };

  return (
    <>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={renderDashboard()} />
        <Route path="/revise" element={auth?.role === 'EMPLOYEE' ? <RevisePage /> : <Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <ToastContainer position="bottom-right" />
    </>
  );
};

export default App;
