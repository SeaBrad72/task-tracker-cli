#!/usr/bin/env node
import { addTask, listTasks, completeTask, deleteTask, Priority } from './tasks.js';
import chalk from 'chalk';

const args = process.argv.slice(2);
const command = args[0];

type FilterType = 'all' | 'pending' | 'completed';

const getPriorityEmoji = (priority: Priority): string => {
  switch (priority) {
    case 'high': return '🔴';
    case 'medium': return '🟡';
    case 'low': return '🟢';
  }
};

const getPriorityColor = (priority: Priority, text: string): string => {
  switch (priority) {
    case 'high': return chalk.red(text);
    case 'medium': return chalk.yellow(text);
    case 'low': return chalk.green(text);
  }
};

const parsePriority = (value: string | undefined): Priority => {
  if (value === 'high' || value === 'medium' || value === 'low') {
    return value;
  }
  return 'medium';
};

const removeFlag = (args: string[], flag: string): string[] => {
  const index = args.indexOf(flag);
  if (index !== -1) {
    args.splice(index, 2);
  }
  return args;
};

const getFilterType = (args: string[]): FilterType => {
  const filterIndex = args.indexOf('--filter');
  if (filterIndex !== -1 && args[filterIndex + 1]) {
    const filterValue = args[filterIndex + 1];
    if (filterValue === 'all' || filterValue === 'pending' || filterValue === 'completed') {
      return filterValue;
    }
  }
  return 'all';
};

const main = async () => {
  try {
    if (command === 'add') {
      const priorityIndex = args.indexOf('--priority');
      const priority = priorityIndex !== -1 ? parsePriority(args[priorityIndex + 1]) : 'medium';
      
      const taskArgs = [...args.slice(1)];
      removeFlag(taskArgs, '--priority');
      
      const title = taskArgs.join(' ');
      
      if (!title) {
        console.log(chalk.red('❌ Please provide a task title'));
        return;
      }
      
      const task = await addTask(title, priority);
      console.log(chalk.green(`✅ Task added: ${chalk.bold(task.title)} ${getPriorityEmoji(task.priority)} ${chalk.dim(`[ID: ${task.id}]`)}`));
      
    } else if (command === 'list') {
      const filterType = getFilterType(args);
      let tasks = await listTasks();
      
      // Apply filter
      if (filterType === 'pending') {
        tasks = tasks.filter(task => !task.completed);
      } else if (filterType === 'completed') {
        tasks = tasks.filter(task => task.completed);
      }
      
      if (tasks.length === 0) {
        console.log(chalk.yellow(`📋 No ${filterType === 'all' ? '' : filterType + ' '}tasks found`));
        return;
      }
      
      // Sort by priority
      const sortedTasks = [...tasks].sort((a, b) => {
        const priorityOrder = { high: 0, medium: 1, low: 2 };
        return priorityOrder[a.priority] - priorityOrder[b.priority];
      });
      
      const filterLabel = filterType === 'all' ? 'All' : filterType === 'pending' ? 'Pending' : 'Completed';
      console.log(chalk.bold.blue(`\n📋 ${filterLabel} Tasks:\n`));
      sortedTasks.forEach(task => {
        const status = task.completed ? '✅' : '⬜';
        const emoji = getPriorityEmoji(task.priority);
        const title = task.completed ? chalk.dim(task.title) : chalk.bold(task.title);
        const id = chalk.dim(`[${task.id}]`);
        const coloredTitle = getPriorityColor(task.priority, title);
        console.log(`${status} ${emoji} ${id} ${coloredTitle}`);
      });
      console.log('');
      
    } else if (command === 'complete') {
      const id = args[1];
      if (!id) {
        console.log(chalk.red('❌ Please provide a task ID'));
        return;
      }
      
      const success = await completeTask(id);
      if (success) {
        console.log(chalk.green(`✅ Task completed: ${chalk.bold(id)}`));
      } else {
        console.log(chalk.red(`❌ Task not found: ${id}`));
      }
      
    } else if (command === 'delete') {
      const id = args[1];
      if (!id) {
        console.log(chalk.red('❌ Please provide a task ID'));
        return;
      }
      
      const success = await deleteTask(id);
      if (success) {
        console.log(chalk.yellow(`🗑️  Task deleted: ${chalk.bold(id)}`));
      } else {
        console.log(chalk.red(`❌ Task not found: ${id}`));
      }
      
    } else {
      console.log(chalk.bold.cyan(`
📝 Task Tracker CLI

${chalk.bold('Usage:')}
  ${chalk.green('add')} <title> [--priority high|medium|low]    Add a new task
  ${chalk.green('list')} [--filter all|pending|completed]       List tasks
  ${chalk.green('complete')} <id>                               Mark a task as complete
  ${chalk.green('delete')} <id>                                 Delete a task

${chalk.bold('Examples:')}
  ${chalk.dim('add "Buy groceries" --priority high')}
  ${chalk.dim('list --filter pending')}
  ${chalk.dim('complete 1234567890')}
  ${chalk.dim('delete 1234567890')}
      `));
    }
  } catch (error) {
    console.error(chalk.red('❌ Error:'), error instanceof Error ? error.message : 'Unknown error');
    process.exit(1);
  }
};

main();
