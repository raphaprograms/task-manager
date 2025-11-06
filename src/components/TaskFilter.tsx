// src/components/TaskFilter.tsx
import React, { useState } from 'react';
import type { TaskFilterProps, TaskStatus, TaskPriority } from '../types';

function TaskFilter({ onFilterChange }: TaskFilterProps) {
  
  const [filters, setFilters] = useState({
    status: '' as TaskStatus | '', 
    priority: '' as TaskPriority | '',
  });

  const handleChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = event.target;

    setFilters(prev => {
      const newFilter = { ...prev, [name]: value }
      onFilterChange(newFilter)
      return newFilter;
    });
  }
  return (
    <div className="my-10 border p-5 rounded flex gap-10 bg-zinc-800">
      <select name="status" value={filters.status} onChange={handleChange} className="bg-zinc-900 p-2 rounded">
        <option value=''>All Statuses</option>
        <option value="pending">Pending</option>
        <option value="in-progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <select name="priority" value={filters.priority} onChange={handleChange} className="bg-zinc-900 p-2 rounded">
        <option value=''>All Priorities</option>
        <option value='low'>Low</option>
        <option value='medium'>Medium</option>
        <option value='high'>High</option>
      </select>
    </div>
  );
}

export default TaskFilter;