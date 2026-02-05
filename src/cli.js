#!/usr/bin/env node
import { addTask, listTasks, completeTask, deleteTask } from './tasks.js';
const [, , command, ...args] = process.argv;
const main = async () => {
    try {
        switch (command) {
            case 'add':
                if (!args[0]) {
                    console.error('❌ Please provide a task title');
                    console.log('Usage: task add "Task title"');
                    process.exit(1);
                }
                const task = await addTask(args.join(' '));
                console.log(`✅ Added task: ${task.title}`);
                console.log(`   ID: ${task.id}`);
                break;
            case 'list':
                const tasks = await listTasks();
                if (tasks.length === 0) {
                    console.log('📋 No tasks yet! Add one with: task add "Your task"');
                }
                else {
                    console.log(`📋 Tasks (${tasks.length}):\n`);
                    tasks.forEach(t => {
                        const status = t.completed ? '✅' : '⬜';
                        console.log(`${status} [${t.id}] ${t.title}`);
                    });
                }
                break;
            case 'complete':
                if (!args[0]) {
                    console.error('❌ Please provide a task ID');
                    console.log('Usage: task complete <id>');
                    process.exit(1);
                }
                const completed = await completeTask(args[0]);
                if (completed) {
                    console.log('✅ Task marked as complete!');
                }
                else {
                    console.error('❌ Task not found');
                    process.exit(1);
                }
                break;
            case 'delete':
                if (!args[0]) {
                    console.error('❌ Please provide a task ID');
                    console.log('Usage: task delete <id>');
                    process.exit(1);
                }
                const deleted = await deleteTask(args[0]);
                if (deleted) {
                    console.log('🗑️  Task deleted!');
                }
                else {
                    console.error('❌ Task not found');
                    process.exit(1);
                }
                break;
            default:
                console.log('Task Tracker CLI\n');
                console.log('Commands:');
                console.log('  add <title>      Add a new task');
                console.log('  list             List all tasks');
                console.log('  complete <id>    Mark task as complete');
                console.log('  delete <id>      Delete a task');
                console.log('\nExamples:');
                console.log('  task add "Buy groceries"');
                console.log('  task list');
                console.log('  task complete 1234567890');
        }
    }
    catch (error) {
        console.error('❌ Error:', error);
        process.exit(1);
    }
};
main();
//# sourceMappingURL=cli.js.map