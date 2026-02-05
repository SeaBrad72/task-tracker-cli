import { describe, it, expect, beforeEach } from 'vitest';
import { addTask, listTasks, completeTask, deleteTask, clearTasks } from '../src/tasks';

describe('Task Tracker', () => {
  beforeEach(() => {
    clearTasks(); // Reset before each test
  });

  it('should add a task', () => {
    const task = addTask('Learn TypeScript');
    
    expect(task.title).toBe('Learn TypeScript');
    expect(task.completed).toBe(false);
    expect(task.id).toBeDefined();
  });

  it('should list all tasks', () => {
    addTask('Task 1');
    addTask('Task 2');
    
    const tasks = listTasks();
    expect(tasks).toHaveLength(2);
  });

  it('should complete a task', () => {
    const task = addTask('Test task');
    const result = completeTask(task.id);
    
    expect(result).toBe(true);
    expect(task.completed).toBe(true);
  });

  it('should delete a task', () => {
    const task = addTask('Delete me');
    const result = deleteTask(task.id);
    
    expect(result).toBe(true);
    expect(listTasks()).toHaveLength(0);
  });
});