import { Injectable, signal } from '@angular/core';
import { Task, TaskStatus } from '../models/model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private tasks = signal<Task[]>(this.getInitialTasks());

  getTasks() {
    return this.tasks.asReadonly();
  }

  getTasksByStatus(status: TaskStatus) {
    return this.tasks().filter(task => task.status === status);
  }

  addTask(task: Omit<Task, 'id' | 'status'>) {
    const newTask: Task = {
      ...task,
      id: this.generateId(),
      status: 'todo'
    };
    
    this.tasks.update(tasks => [...tasks, newTask]);
  }

  updateTask(id: string, updates: Partial<Task>) {
    this.tasks.update(tasks => 
      tasks.map(task => 
        task.id === id ? { ...task, ...updates } : task
      )
    );
  }

  deleteTask(id: string) {
    this.tasks.update(tasks => tasks.filter(task => task.id !== id));
  }

  moveTask(taskId: string, newStatus: TaskStatus) {
    this.updateTask(taskId, { status: newStatus });
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
  }

  private getInitialTasks(): Task[] {
    return [
      { 
        id: this.generateId(), 
        title: 'Ler capítulo 3 de Algoritmos', 
        due: this.addDaysISO(2), 
        level: 'high', 
        desc: 'Priorizar exercícios 3.1-3.5', 
        status: 'todo' 
      },
      { 
        id: this.generateId(), 
        title: 'Resolver lista de TS', 
        due: this.addDaysISO(5), 
        level: 'medium', 
        desc: 'Atenção a generics', 
        status: 'doing' 
      },
      { 
        id: this.generateId(), 
        title: 'Revisão rápida: HTML/CSS', 
        due: this.addDaysISO(10), 
        level: 'low', 
        desc: '30 minutos', 
        status: 'done' 
      }
    ];
  }

  private addDaysISO(days: number): string {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.toISOString().split('T')[0];
  }
}