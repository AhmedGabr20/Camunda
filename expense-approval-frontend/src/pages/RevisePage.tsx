import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Header from '../components/Header';
import { api } from '../services/api';
import { TaskSummary } from '../types';

const RevisePage = () => {
  const [tasks, setTasks] = useState<TaskSummary[]>([]);
  const [selectedTask, setSelectedTask] = useState<TaskSummary | null>(null);
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [receiptDate, setReceiptDate] = useState('');

  const loadTasks = async () => {
    try {
      const response = await api.get<TaskSummary[]>('/api/tasks');
      const reviseTasks = response.data.filter((task) => task.name === 'Revise Request');
      setTasks(reviseTasks);
    } catch (error) {
      toast.error('Failed to load revise tasks.');
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleSelect = (task: TaskSummary) => {
    setSelectedTask(task);
    setAmount(String(task.variables.amount || ''));
    setDescription(String(task.variables.description || ''));
    setReceiptDate(String(task.variables.receiptDate || ''));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!selectedTask) {
      return;
    }
    try {
      await api.post(`/api/tasks/${selectedTask.id}/complete`, {
        amount: Number(amount),
        description,
        receiptDate
      });
      toast.success('Revision submitted.');
      setSelectedTask(null);
      await loadTasks();
    } catch (error) {
      toast.error('Failed to submit revision.');
    }
  };

  return (
    <div className="container">
      <Header />
      <div className="card">
        <h2>Revise Requests</h2>
        {tasks.length === 0 ? (
          <p>No revision tasks assigned.</p>
        ) : (
          <div className="list">
            {tasks.map((task) => (
              <div key={task.id} className="card">
                <h3>{task.name}</h3>
                <button onClick={() => handleSelect(task)}>Revise</button>
              </div>
            ))}
          </div>
        )}
      </div>
      {selectedTask && (
        <form className="card" onSubmit={handleSubmit}>
          <h3>Update Expense Details</h3>
          <label>
            Amount
            <input
              type="number"
              value={amount}
              onChange={(event) => setAmount(event.target.value)}
              required
            />
          </label>
          <label>
            Description
            <input
              type="text"
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              required
            />
          </label>
          <label>
            Receipt Date
            <input
              type="date"
              value={receiptDate}
              onChange={(event) => setReceiptDate(event.target.value)}
              required
            />
          </label>
          <button type="submit">Submit Revision</button>
        </form>
      )}
    </div>
  );
};

export default RevisePage;
