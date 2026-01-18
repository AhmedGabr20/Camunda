import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import Header from '../components/Header';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { api } from '../services/api';
import { TaskSummary } from '../types';

const ManagerDashboard = () => {
  const [tasks, setTasks] = useState<TaskSummary[]>([]);
  const [selectedTask, setSelectedTask] = useState<TaskSummary | null>(null);

  const loadTasks = async () => {
    try {
      const response = await api.get<TaskSummary[]>('/api/tasks');
      setTasks(response.data);
    } catch (error) {
      toast.error('Failed to load tasks.');
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleComplete = async (payload: { decision: string; comments: string }) => {
    if (!selectedTask) {
      return;
    }
    try {
      await api.post(`/api/tasks/${selectedTask.id}/complete`, payload);
      toast.success('Task completed.');
      setSelectedTask(null);
      await loadTasks();
    } catch (error) {
      toast.error('Failed to complete task.');
    }
  };

  return (
    <div className="container">
      <Header />
      <div className="card">
        <h2>Pending Approvals</h2>
        <TaskList tasks={tasks} onSelect={setSelectedTask} />
      </div>
      {selectedTask && (
        <div className="card">
          <h3>Request Details</h3>
          <p>Employee: {String(selectedTask.variables.employeeId || '')}</p>
          <p>Amount: {String(selectedTask.variables.amount || '')}</p>
          <p>Description: {String(selectedTask.variables.description || '')}</p>
          <p>Receipt Date: {String(selectedTask.variables.receiptDate || '')}</p>
        </div>
      )}
      {selectedTask && (
        <TaskForm
          task={selectedTask}
          onSubmit={handleComplete}
          onClose={() => setSelectedTask(null)}
        />
      )}
    </div>
  );
};

export default ManagerDashboard;
