import { TaskSummary } from '../types';

interface Props {
  tasks: TaskSummary[];
  onSelect: (task: TaskSummary) => void;
}

const TaskList = ({ tasks, onSelect }: Props) => {
  if (!tasks.length) {
    return <p>No tasks assigned yet.</p>;
  }

  return (
    <div className="list">
      {tasks.map((task) => (
        <div key={task.id} className="card">
          <h3>{task.name}</h3>
          <p>
            Task ID: {task.id}
            {task.assignee ? ` • Assigned to ${task.assignee}` : ' • Unassigned'}
          </p>
          <button onClick={() => onSelect(task)}>Open Task</button>
        </div>
      ))}
    </div>
  );
};

export default TaskList;
