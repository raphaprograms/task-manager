import React from 'react';
import type { TaskStatus, TaskItemProps, TaskPriority } from '../types'

// types/index.ts
// export interface TaskItemProps {
//   task: Task;
//   onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
//   onDelete: (taskId: string) => void;
// }

function TaskItem({ task, onStatusChange, onDelete }: TaskItemProps) {
  // const due = task.dueDate ? new Date(task.dueDate) : null;

  const handleStatusChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onStatusChange(task.id, event.target.value as TaskStatus);
  }

  const handleDelete = () => {
    onDelete(task.id)
  }

  const statusStyles: { [key in TaskStatus]: string } = {
    pending: "text-yellow-400 font-semibold",
    'in-progress': "text-blue-400 font-semibold",
    completed: "text-green-400 font-semibold",
  };

  const priorityStyles: { [key in TaskPriority]: string } = {
    low: "text-green-500",
    medium: " text-yellow-500",
    high: "text-red-500",
  };

  return (
   <div className="mb-5 p-5 border rounded-lg shadow-md bg-zinc-800 hover:bg-zinc-700 transition duration-150 ease-in-out">
      <div className="flex justify-between items-start">
        <div className="flex flex-col gap-2">
          <div className="text-xl font-semibold">{task.title}</div>
          <div className="text-zinc-400">{task.description}</div>
          <div className="text-sm">
            Status:{" "}
            <span className={statusStyles[task.status]}>{task.status}</span>
          </div>
          <div className="text-sm">
            Priority:{" "}
            <span className={priorityStyles[task.priority]}>{task.priority}</span>
          </div>
          <div className="text-sm text-zinc-500">Due Date: {task.dueDate}</div>
        </div>
        
        <button 
            onClick={handleDelete}
            className="text-red-500 hover:text-red-400 transition ml-4"
        >
            Delete
        </button>
      </div>

      <div className="mt-4 flex justify-end">
        <select
            value={task.status}
            onChange={handleStatusChange}
            className={`bg-zinc-900 h-10 p-2 rounded ${statusStyles[task.status]}`}
        >
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
        </select>
      </div>
    </div>
  );
}

export default TaskItem;