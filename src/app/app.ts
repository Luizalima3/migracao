import { Component, inject, signal } from '@angular/core';
import { TaskService } from './services/service';
import { TaskColumnComponent } from './components/column/column';
import { TaskFormComponent } from './components/form/form';
import { Task } from './models/model';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TaskColumnComponent, TaskFormComponent],
  template: `
    <div class="bg-slate-50 min-h-screen p-6">
      <div class="max-w-6xl mx-auto">
        <header class="mb-6">
          <h1 class="text-3xl font-bold text-slate-800">Gerenciador de Tarefas - Estudos</h1>
          <p class="text-slate-600 mt-1">Cards em 3 colunas: Para fazer, Em andamento, Concluídas.</p>
        </header>

        <div class="mb-6 flex items-center justify-between">
          <div>
            <p class="text-slate-600">Adicione novas tarefas pelo botão <span class="font-semibold">+</span>.</p>
          </div>
          <div>
            <button 
              (click)="showModal.set(true)"
              aria-label="Adicionar tarefa" 
              class="w-10 h-10 rounded-full bg-indigo-600 text-white flex items-center justify-center text-2xl hover:bg-indigo-700"
            >
              +
            </button>
          </div>
        </div>

        <main>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <app-task-column 
              status="todo"
              [tasks]="taskService.getTasksByStatus('todo')"
              (edit)="startEdit($event)"
              (delete)="deleteTask($event)"
              (move)="moveTask($event.taskId, $event.newStatus)"
            />
            <app-task-column 
              status="doing"
              [tasks]="taskService.getTasksByStatus('doing')"
              (edit)="startEdit($event)"
              (delete)="deleteTask($event)"
              (move)="moveTask($event.taskId, $event.newStatus)"
            />
            <app-task-column 
              status="done"
              [tasks]="taskService.getTasksByStatus('done')"
              (edit)="startEdit($event)"
              (delete)="deleteTask($event)"
              (move)="moveTask($event.taskId, $event.newStatus)"
            />
          </div>
        </main>

        <footer class="mt-6 text-sm text-slate-500">
          Dados em memória (não persistem após recarregar).
        </footer>

        <app-task-form 
          [visible]="showModal()"
          [editingTask]="editingTask()"
          (save)="onSaveTask($event)"
          (close)="onCloseModal()"
        />
      </div>
    </div>
  `
})
export class AppComponent {
  taskService = inject(TaskService);
  
  showModal = signal(false);
  editingTask = signal<Task | null>(null);

  startEdit(task: Task) {
    this.editingTask.set(task);
    this.showModal.set(true);
  }

  onSaveTask(taskData: Omit<Task, 'id' | 'status'>) {
    if (this.editingTask()) {
      this.taskService.updateTask(this.editingTask()!.id, taskData);
    } else {
      this.taskService.addTask(taskData);
    }
    this.onCloseModal();
  }

  deleteTask(taskId: string) {
    this.taskService.deleteTask(taskId);
  }

  moveTask(taskId: string, newStatus: Task['status']) {
    this.taskService.moveTask(taskId, newStatus);
  }

  onCloseModal() {
    this.showModal.set(false);
    this.editingTask.set(null);
  }
}