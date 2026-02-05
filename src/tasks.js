// src/tasks.ts
import { promises as fs } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
// Get directory path in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const TASKS_FILE = join(__dirname, '..', 'tasks.json');
let tasks = [];
// Load tasks from file
export const loadTasks = async () => {
    try {
        const data = await fs.readFile(TASKS_FILE, 'utf-8');
        tasks = JSON.parse(data);
        return tasks;
    }
    catch (error) {
        // File doesn't exist yet, return empty array
        tasks = [];
        return tasks;
    }
};
// Save tasks to file
const saveTasks = async () => {
    await fs.writeFile(TASKS_FILE, JSON.stringify(tasks, null, 2));
};
export const addTask = async (title) => {
    const task = {
        id: Date.now().toString(),
        title: title.trim(),
        completed: false,
        createdAt: new Date().toISOString(),
    };
    tasks.push(task);
    await saveTasks();
    return task;
};
export const listTasks = () => {
    return tasks;
};
export const completeTask = async (id) => {
    const task = tasks.find(t => t.id === id);
    if (task) {
        task.completed = true;
        await saveTasks();
        return true;
    }
    return false;
};
export const deleteTask = async (id) => {
    const initialLength = tasks.length;
    tasks = tasks.filter(t => t.id !== id);
    if (tasks.length < initialLength) {
        await saveTasks();
        return true;
    }
    return false;
};
// For testing - reset state
export const clearTasks = () => {
    tasks = [];
};
//# sourceMappingURL=tasks.js.map