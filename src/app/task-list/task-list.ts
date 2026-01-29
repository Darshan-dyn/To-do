import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgFor, NgIf, NgClass } from '@angular/common';  // ✅ Add NgClass
import { FormsModule } from '@angular/forms';
import { Task } from '../app'; // ✅ Adjust path if needed

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [NgFor, NgIf, NgClass, FormsModule],  // ✅ Include NgClass here
  templateUrl: './task-list.html',
  styleUrls: ['./task-list.css']
})
export class TaskListComponent {
  @Input() tasks: Task[] = [];
  @Output() deleteTask = new EventEmitter<number>();
  @Output() updateTask = new EventEmitter<{ index: number; updatedTask: Task }>();
  @Output() toggleComplete = new EventEmitter<number>();

  editIndex: number | null = null;
  editedTaskText: string = '';

  startEdit(index: number, taskText: string) {
    this.editIndex = index;
    this.editedTaskText = taskText;
  }

  saveEdit(index: number) {
    const originalTask = this.tasks[index];
    if (this.editedTaskText.trim()) {
      this.updateTask.emit({
        index,
        updatedTask: {
          ...originalTask,
          text: this.editedTaskText
        }
      });
      this.editIndex = null;
    }
  }

  cancelEdit() {
    this.editIndex = null;
    this.editedTaskText = '';
  }
}
