import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Task } from '../app';  // ✅ Ensure this path matches your structure

@Component({
  selector: 'app-add-task',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-task.html',
})
export class AddTaskComponent {
  taskText = '';
  taskDueDate = '';
  taskPriority = 'Medium';

  @Output() taskAdded = new EventEmitter<Task>();

  addTask() {
    if (this.taskText.trim()) {
      this.taskAdded.emit({
        text: this.taskText,
        dueDate: this.taskDueDate,
        priority: this.taskPriority,
        completed: false
      });

      // Reset form fields
      this.taskText = '';
      this.taskDueDate = '';
      this.taskPriority = 'Medium';
    }
  }
}
