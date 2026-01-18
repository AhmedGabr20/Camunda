import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import Header from '../components/Header';
import StatusBadge from '../components/StatusBadge';
import SubmitForm from '../components/SubmitForm';
import { api } from '../services/api';
import { getAuth } from '../services/auth';
import { ExpenseRequest } from '../types';

const STORAGE_KEY = 'expense-approval-requests';

const EmployeeDashboard = () => {
  const auth = getAuth();
  const [requests, setRequests] = useState<ExpenseRequest[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      setRequests(JSON.parse(raw));
    }
  }, []);

  const persistRequests = (updated: ExpenseRequest[]) => {
    setRequests(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const handleSubmit = async (payload: {
    employeeId: string;
    amount: number;
    description: string;
    receiptDate: string;
  }) => {
    try {
      const response = await api.post('/api/process/start', payload);
      const newRequest: ExpenseRequest = {
        id: response.data.processInstanceId,
        employeeId: payload.employeeId,
        amount: payload.amount,
        description: payload.description,
        receiptDate: payload.receiptDate,
        status: 'Pending'
      };
      persistRequests([newRequest, ...requests]);
      toast.success('Expense request submitted.');
    } catch (error) {
      toast.error('Failed to submit expense request.');
    }
  };

  return (
    <div className="container">
      <Header />
      <div className="card">
        <p>
          Need to update a request? <Link to="/revise">Revise your pending tasks</Link>.
        </p>
      </div>
      {auth && <SubmitForm employeeId={auth.username} onSubmit={handleSubmit} />}
      <div className="card">
        <h2>My Requests</h2>
        {requests.length === 0 ? (
          <p>No requests submitted yet.</p>
        ) : (
          <div className="list">
            {requests.map((request) => (
              <div key={request.id} className="card">
                <h3>{request.description}</h3>
                <p>
                  Amount: ${request.amount.toFixed(2)} • Receipt Date: {request.receiptDate}
                </p>
                <StatusBadge status={request.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default EmployeeDashboard;
