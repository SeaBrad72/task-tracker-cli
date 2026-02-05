import { promises as fs } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const TASKS_FILE = join(__dirname, '..', 'tasks.json');

export type Priority = 'high' | 'medium' | 'low';

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  priority: Priority;
  createdAt: string;
}

let tasks: Task[] = [];

const saveTasks = async (): Promise<void> => {
  await fs.writeFile(TASKS_FILE, JSON.stringify(tasks, null, 2));
};

export const loadTasks = async (): Promise<Task[]> => {
  try {
    const data = await fs.readFile(TASKS_FILE, 'utf-8');
    tasks = JSON.parse(data);
    return tasks;
  } catch (error) {
    tasks = [];
    return [];
  }
};

export const addTask = async (title: string, priority: Priority = 'medium'): Promise<Task> => {
  await loadTasks();
  
  const task: Task = {
    id: Date.now().toString(),
    title: title.trim(),
    completed: false,
    priority,
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  await saveTasks();
  return task;
};

export const listTasks = async (): Promise<Task[]> => {
  await loadTasks();
  return tasks;
};

export const completeTask = async (id: string): Promise<boolean> => {
  await loadTasks();
  
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = true;
    await saveTasks();
    return true;
  }
  return false;
};

export const deleteTask = async (id: string): Promise<boolean> => {
  await loadTasks();
  
  const initialLength = tasks.length;
  tasks = tasks.filter(t => t.id !== id);
  if (tasks.length < initialLength) {
    await saveTasks();
    return true;
  }
  return false;
};

export const clearTasks = async (): Promise<void> => {
  tasks = [];
  await saveTasks();
};