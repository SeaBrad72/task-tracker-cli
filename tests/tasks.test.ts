import { describe, it, expect, beforeEach } from 'vitest';
import { addTask, listTasks, completeTask, deleteTask, clearTasks, loadTasks, Priority } from '../dist/tasks.js';

describe('Task Manager', () => {
  beforeEach(async () => {
    await clearTasks();
  });

  it('should add a task with default priority', async () => {
    const task = await addTask('Learn TypeScript');
    
    expect(task.title).toBe('Learn TypeScript');
    expect(task.completed).toBe(false);
    expect(task.priority).toBe('medium'); // default
    expect(task.id).toBeDefined();
  });

  it('should add a task with high priority', async () => {
    const task = await addTask('Fix critical bug', 'high');
    
    expect(task.title).toBe('Fix critical bug');
    expect(task.priority).toBe('high');
  });

  it('should list all tasks', async () => {
    await addTask('Task 1', 'low');
    await addTask('Task 2', 'high');
    
    const tasks = await listTasks();
    expect(tasks).toHaveLength(2);
  });

  it('should complete a task', async () => {
    const task = await addTask('Task to complete', 'medium');
    const result = await completeTask(task.id);
    
    expect(result).toBe(true);
    const tasks = await listTasks();
    expect(tasks[0].completed).toBe(true);
  });

  it('should delete a task', async () => {
    const task = await addTask('Task to delete', 'low');
    const result = await deleteTask(task.id);
    
    expect(result).toBe(true);
    const tasks = await listTasks();
    expect(tasks).toHaveLength(0);
  });

  it('should handle different priority levels', async () => {
    const high = await addTask('High priority', 'high');
    const medium = await addTask('Medium priority', 'medium');
    const low = await addTask('Low priority', 'low');
    
    expect(high.priority).toBe('high');
    expect(medium.priority).toBe('medium');
    expect(low.priority).toBe('low');
  });
});
