// src/app/components/form/form.ts
import { Component, output, input, effect } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task, TaskLevel } from '../../models/model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [FormsModule],
  template: `
    @if (visible()) {
      <div class="fixed inset-0 z-40 flex items-center justify-center">
        <div class="absolute inset-0 bg-black/40" (click)="close.emit()"></div>
        <div class="relative bg-white rounded-lg shadow-lg w-full max-w-2xl mx-4 p-6 z-50">
          <div class="flex items-start justify-between mb-4">
            <h3 class="text-lg font-semibold">{{ editingTask() ? 'Editar tarefa' : 'Nova tarefa' }}</h3>
            <button 
              class="text-slate-500 hover:text-slate-800"
              (click)="close.emit()"
            >
              ✕
            </button>
          </div>

          <form (ngSubmit)="onSubmit()" class="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
            <div>
              <label class="text-sm text-slate-700">Título</label>
              <input 
                [(ngModel)]="formData.title" 
                name="title"
                required 
                class="w-full mt-1 p-2 border rounded" 
              />
            </div>
            <div>
              <label class="text-sm text-slate-700">Data término</label>
              <input 
                [(ngModel)]="formData.due" 
                name="due"
                type="date" 
                required 
                class="w-full mt-1 p-2 border rounded" 
              />
            </div>
            <div>
              <label class="text-sm text-slate-700">Nível</label>
              <select 
                [(ngModel)]="formData.level" 
                name="level"
                class="w-full mt-1 p-2 border rounded"
              >
                <option value="low">Baixo</option>
                <option value="medium">Médio</option>
                <option value="high">Alto</option>
              </select>
            </div>
            <div class="md:col-span-3">
              <label class="text-sm text-slate-700">Descrição (breve)</label>
              <textarea 
                [(ngModel)]="formData.desc" 
                name="desc"
                rows="2" 
                class="w-full mt-1 p-2 border rounded"
              ></textarea>
            </div>
            <div class="md:col-span-3 text-right">
              <button 
                type="submit" 
                class="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
              >
                {{ editingTask() ? 'Atualizar tarefa' : 'Salvar tarefa' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    }
  `
})
export class TaskFormComponent {
  visible = input(false);
  editingTask = input<Task | null>(null);

  save = output<Omit<Task, 'id' | 'status'>>();
  close = output();

  formData: {
    title: string;
    due: string;
    level: TaskLevel;
    desc: string;
  } = {
    title: '',
    due: '',
    level: 'medium',
    desc: ''
  };

  constructor() {
    effect(() => {
      const task = this.editingTask();
      if (task) {
        this.formData = {
          title: task.title,
          due: task.due,
          level: task.level,
          desc: task.desc
        };
      } else {
        this.resetForm();
      }
    });
  }

  onSubmit() {
    this.save.emit(this.formData);
    this.resetForm();
  }

  private resetForm() {
    this.formData = {
      title: '',
      due: '',
      level: 'medium',
      desc: ''
    };
  }
}