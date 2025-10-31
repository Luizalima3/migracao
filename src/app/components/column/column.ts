// src/app/components/column/column.ts
import { Component, Input, output } from '@angular/core';
import { Task, TaskStatus } from '../../models/model';
import { TaskCardComponent } from '../card/card';

@Component({
  selector: 'app-task-column',
  standalone: true,
  imports: [TaskCardComponent],
  template: `
    <div class="h-full">
      <div class="bg-white rounded-xl shadow-sm border border-slate-200 p-6 h-full flex flex-col">
        <!-- Column Header -->
        <div class="flex items-center gap-3 mb-4 pb-4 border-b border-slate-200">
          <div class="w-3 h-3 rounded-full" [class]="getStatusColor()"></div>
          <h2 class="font-semibold text-slate-800 text-lg">{{ getColumnTitle() }}</h2>
          <span class="ml-auto bg-slate-100 text-slate-600 text-sm font-medium px-3 py-1 rounded-full">
            {{ tasks.length }}
          </span>
        </div>
        
        <!-- Tasks Container -->
        <div 
          class="space-y-4 flex-1 min-h-[300px]"
          (dragover)="onDragOver($event)"
          (drop)="onDrop($event)"
        >
          @if (tasks.length === 0) {
            <div class="flex flex-col items-center justify-center h-full text-slate-400 p-8 border-2 border-dashed border-slate-200 rounded-lg">
              <svg class="w-12 h-12 mb-3 opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <p class="text-sm text-center">Nenhuma tarefa {{ getEmptyStateText() }}</p>
            </div>
          } @else {
            @for (task of tasks; track task.id) {
              <app-task-card 
                [task]="task"
                (edit)="edit.emit($event)"
                (delete)="delete.emit($event)"
              />
            }
          }
        </div>
      </div>
    </div>
  `
})
export class TaskColumnComponent {
  @Input({ required: true }) status!: TaskStatus;
  @Input({ required: true }) tasks: Task[] = [];
  
  edit = output<Task>();
  delete = output<string>();
  move = output<{taskId: string, newStatus: TaskStatus}>();

  onDragOver(event: DragEvent) {
    event.preventDefault();
    (event.currentTarget as HTMLElement).classList.add('bg-slate-50', 'rounded-lg');
  }

  onDrop(event: DragEvent) {
    event.preventDefault();
    (event.currentTarget as HTMLElement).classList.remove('bg-slate-50', 'rounded-lg');
    const taskId = event.dataTransfer?.getData('text/plain');
    if (taskId) {
      this.move.emit({ taskId, newStatus: this.status });
    }
  }

  getColumnTitle(): string {
    const titles = { todo: 'Para fazer', doing: 'Em andamento', done: 'Concluídas' };
    return titles[this.status];
  }

  getStatusColor(): string {
    const colors = { 
      todo: 'bg-rose-500', 
      doing: 'bg-amber-500', 
      done: 'bg-emerald-500' 
    };
    return colors[this.status];
  }

  getEmptyStateText(): string {
    const texts = { 
      todo: 'para fazer', 
      doing: 'em andamento', 
      done: 'concluída' 
    };
    return texts[this.status];
  }
}