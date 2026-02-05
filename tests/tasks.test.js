import { describe, it, expect, beforeEach } from 'vitest';
import { addTask, listTasks, completeTask, deleteTask, clearTasks, loadTasks } from '../src/tasks';
describe('Task Manager', () => {
    beforeEach(async () => {
        await clearTasks();
    });
    it('should add a task', async () => {
        const task = await addTask('Learn TypeScript');
        expect(task.title).toBe('Learn TypeScript');
        expect(task.completed).toBe(false);
        expect(task.id).toBeDefined();
    });
    it('should list all tasks', async () => {
        await addTask('Task 1');
        await addTask('Task 2');
        const tasks = await listTasks();
        expect(tasks).toHaveLength(2);
    });
    it('should complete a task', async () => {
        const task = await addTask('Task to complete');
        const result = await completeTask(task.id);
        expect(result).toBe(true);
        const tasks = await listTasks();
        expect(tasks[0].completed).toBe(true);
    });
    it('should delete a task', async () => {
        const task = await addTask('Task to delete');
        const result = await deleteTask(task.id);
        expect(result).toBe(true);
        const tasks = await listTasks();
        expect(tasks).toHaveLength(0);
    });
});
//# sourceMappingURL=tasks.test.js.map