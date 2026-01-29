// app.routes.ts
import { Routes } from '@angular/router';
import { TaskListComponent } from './task-list/task-list'; // ✅ keep this if task-list exists

export const routes: Routes = [
    { path: '', redirectTo: 'tasks', pathMatch: 'full' },
    { path: 'tasks', component: TaskListComponent }
];
