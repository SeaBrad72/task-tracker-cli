export interface Task {
    id: string;
    title: string;
    completed: boolean;
    createdAt: string;
}
export declare const loadTasks: () => Promise<Task[]>;
export declare const addTask: (title: string) => Promise<Task>;
export declare const listTasks: () => Task[];
export declare const completeTask: (id: string) => Promise<boolean>;
export declare const deleteTask: (id: string) => Promise<boolean>;
export declare const clearTasks: () => void;
//# sourceMappingURL=tasks.d.ts.map