// src/tasks.ts
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: Date;
}

let tasks: Task[] = [];

export const addTask = (title: string): Task => {
  const task: Task = {
    id: Date.now().toString(),
    title: title.trim(),
    completed: false,
    createdAt: new Date(),
  };
  tasks.push(task);
  return task;
};

export const listTasks = (): Task[] => {
  return tasks;
};

export const completeTask = (id: string): boolean => {
  const task = tasks.find(t => t.id === id);
  if (task) {
    task.completed = true;
    return true;
  }
  return false;
};

export const deleteTask = (id: string): boolean => {
  const initialLength = tasks.length;
  tasks = tasks.filter(t => t.id !== id);
  return tasks.length < initialLength;
};

// For testing - reset state
export const clearTasks = (): void => {
  tasks = [];
};