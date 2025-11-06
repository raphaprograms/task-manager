import React from 'react';
import type { TaskStatus, TaskItemProps } from '../types'

// types/index.ts
// export interface TaskItemProps {
//   task: Task;
//   onStatusChange: (taskId: string, newStatus: TaskStatus) => void;
//   onDelete: (taskId: string) => void;
// }

const statuses: TaskStatus[] = ['pending', 'in-progress', 'completed']

function TaskItem({ task }: TaskItemProps) {
  const due = task.dueDate ? new Date(task.dueDate) : null;

  return (
    <div className="mb-5">
      <div>{task.title}</div>
      <div>{task.description}</div>
      <div>Status: {task.status}</div>
      <div>Priority: {task.priority}</div>
      <div>Due Date: {task.dueDate}</div>
    </div>
  );
}

export default TaskItem;