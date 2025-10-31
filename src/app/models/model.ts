export interface Task {
  id: string;
  title: string;
  due: string; // ISO date
  level: 'low' | 'medium' | 'high';
  desc: string;
  status: 'todo' | 'doing' | 'done';
}

export type TaskStatus = Task['status'];
export type TaskLevel = Task['level'];