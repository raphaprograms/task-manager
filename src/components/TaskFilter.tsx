// types/index.ts
import type { TaskStatus } from "./TaskList";
import { useState } from "react";


export interface TaskFilterProps {
  onFilterChange: (filters: {
    status?: TaskStatus;
    priority?: 'low' | 'medium' | 'high';
  }) => void;
}

