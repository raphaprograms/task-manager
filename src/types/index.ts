

type TaskStatus = 'pending' | 'inprogress' | 'completed';
type TaskPriority = 'low' | 'med' | 'high';

interface Task {
    id: string;
    title: string;
    description?: string;
    status: TaskStatus;
    priority: TaskPriority;
    dueDate?: string;
}