// src/app/components/card/card.ts
import { Component, Input, output } from '@angular/core';
import { Task } from '../../models/model';

@Component({
  selector: 'app-task-card',
  standalone: true,
  template: `
    <div 
      class="group bg-white rounded-lg p-4 border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-200 cursor-move"
      draggable="true"
      (dragstart)="onDragStart($event)"
      (dragend)="onDragEnd($event)"
    >
      <div class="flex items-start justify-between gap-3">
        <div class="flex items-start gap-3 flex-1">
          <!-- Priority Dot -->
          <span 
            class="dot w-3 h-3 rounded-full mt-1.5 flex-shrink-0" 
            [class]="getProximityClass()"
            [title]="getProximityTooltip()"
          ></span>
          
          <!-- Task Content -->
          <div class="flex-1 min-w-0">
            <div class="font-semibold text-slate-800 text-sm mb-1 leading-tight">{{ task.title }}</div>
            <div class="text-xs text-slate-500 mb-2">
              Término: {{ task.due }} • {{ getLevelLabel() }}
            </div>
            
            <!-- Description -->
            @if (task.desc) {
              <p class="text-sm text-slate-600 leading-relaxed">{{ task.desc }}</p>
            }
          </div>
        </div>
        
        <!-- Action Buttons -->
        <div class="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex-shrink-0">
          <button 
            class="text-xs text-slate-500 hover:text-slate-700 px-2 py-1 rounded hover:bg-slate-100 transition-colors"
            (click)="edit.emit(task)"
          >
            Editar
          </button>
          <button 
            class="text-xs text-red-500 hover:text-red-700 px-2 py-1 rounded hover:bg-red-50 transition-colors"
            (click)="delete.emit(task.id)"
          >
            Excluir
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .dot {
      width: 14px;
      height: 14px;
      border-radius: 9999px;
      display: inline-block;
    }
  `]
})
export class TaskCardComponent {
  @Input({ required: true }) task!: Task;
  
  edit = output<Task>();
  delete = output<string>();

  onDragStart(event: DragEvent) {
    event.dataTransfer?.setData('text/plain', this.task.id);
    (event.target as HTMLElement).classList.add('opacity-70', 'scale-95');
  }

  onDragEnd(event: DragEvent) {
    (event.target as HTMLElement).classList.remove('opacity-70', 'scale-95');
  }

  getLevelLabel(): string {
    const labels = { low: 'Baixa', medium: 'Média', high: 'Alta' };
    return labels[this.task.level];
  }

  getProximityClass(): string {
    const today = new Date();
    const due = new Date(this.task.due);
    const diff = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diff < 0) return 'bg-gray-500';
    if (diff <= 1) return 'bg-red-500';
    if (diff <= 3) return 'bg-orange-400';
    if (diff <= 7) return 'bg-yellow-300';
    return 'bg-green-400';
  }

  getProximityTooltip(): string {
    const today = new Date();
    const due = new Date(this.task.due);
    const diff = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diff < 0) return 'Prazo expirado';
    if (diff === 0) return 'Vence hoje';
    if (diff === 1) return 'Vence amanhã';
    return `Vence em ${diff} dias`;
  }
}