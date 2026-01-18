import { useState } from 'react';
import { TaskSummary } from '../types';

interface Props {
  task: TaskSummary;
  onSubmit: (payload: { decision: string; comments: string }) => void;
  onClose: () => void;
}

const TaskForm = ({ task, onSubmit, onClose }: Props) => {
  const [decision, setDecision] = useState('approve');
  const [comments, setComments] = useState('');

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({ decision, comments });
  };

  return (
    <div className="card">
      <h2>{task.name}</h2>
      <p>Process Instance: {task.processInstanceId}</p>
      <form onSubmit={handleSubmit}>
        <label>
          Decision
          <select value={decision} onChange={(event) => setDecision(event.target.value)}>
            <option value="approve">Approve</option>
            <option value="reject">Reject</option>
            <option value="revise">Revise</option>
          </select>
        </label>
        <label>
          Comments
          <textarea
            value={comments}
            onChange={(event) => setComments(event.target.value)}
            rows={4}
          />
        </label>
        <div className="row">
          <button type="submit">Submit</button>
          <button type="button" className="secondary" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default TaskForm;
