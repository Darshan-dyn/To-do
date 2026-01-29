import { Component } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ Required for *ngIf, *ngFor
import { AddTaskComponent } from './add-task/add-task';


export interface Task {
  text: string;
  dueDate: string;
  priority: string;
  completed: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, AddTaskComponent,],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  tasks: Task[] = [];
  filteredTasks: Task[] = [];
  filter: 'all' | 'completed' | 'progress' = 'all';
  isDarkMode = false;

  selectedTaskIndex: number | null = null;
  showSubmitButton = false;
  showCompletionMessage = false;

  constructor() {
    const storedTasks = localStorage.getItem('tasks');
    if (storedTasks) {
      this.tasks = JSON.parse(storedTasks);
    }

    const storedTheme = localStorage.getItem('darkMode');
    if (storedTheme === 'true') {
      this.isDarkMode = true;
      document.body.classList.add('dark-mode');
    }

    this.applyFilter();
  }

  private updateLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  addTask(task: Task) {
    this.tasks.push(task);
    this.updateLocalStorage();
    this.applyFilter();
  }

  removeTask(index: number) {
    this.tasks.splice(index, 1);
    this.updateLocalStorage();
    this.applyFilter();
  }

  updateTask(event: { index: number; updatedTask: Task }) {
    this.tasks[event.index] = event.updatedTask;
    this.updateLocalStorage();
    this.applyFilter();
  }

  toggleComplete(index: number) {
    this.tasks[index].completed = !this.tasks[index].completed;
    this.updateLocalStorage();
    this.applyFilter();
  }

  setFilter(type: 'all' | 'completed' | 'progress') {
    this.filter = type;
    this.applyFilter();
  }

  applyFilter() {
    if (this.filter === 'all') {
      this.filteredTasks = [...this.tasks];
    } else if (this.filter === 'completed') {
      this.filteredTasks = this.tasks.filter(task => task.completed);
    } else {
      this.filteredTasks = this.tasks.filter(task => !task.completed);
    }
  }

  toggleDarkMode() {
    this.isDarkMode = !this.isDarkMode;
    document.body.classList.toggle('dark-mode', this.isDarkMode);
    localStorage.setItem('darkMode', String(this.isDarkMode));
  }

  selectTask(index: number) {
    this.selectedTaskIndex = index;
    this.showSubmitButton = true;
  }

  markTaskCompleted() {
    if (this.selectedTaskIndex !== null) {
      this.tasks[this.selectedTaskIndex].completed = true;
      this.updateLocalStorage();
      this.applyFilter();
      this.showCompletionMessage = true;
      this.showSubmitButton = false;
      this.selectedTaskIndex = null;

      setTimeout(() => {
        this.showCompletionMessage = false;
      }, 2000);
    }
  }

  // ✅ NEW METHOD: Edit task by index
  editTask(index: number) {
    const existingTask = this.tasks[index];
    const newText = prompt('Update task text:', existingTask.text);
    const newDueDate = prompt('Update due date:', existingTask.dueDate);
    const newPriority = prompt('Update priority (Low, Medium, High):', existingTask.priority);

    if (newText && newDueDate && newPriority) {
      this.tasks[index] = {
        ...existingTask,
        text: newText,
        dueDate: newDueDate,
        priority: newPriority
      };
      this.updateLocalStorage();
      this.applyFilter();
    }
  }
}
