import type { Task, AuthState } from "../types";

class MockAPI {
  private static STORAGE_KEY = 'task_app_data';
  private static AUTH_KEY = 'task_app_auth';

  static delay(ms: number = 300) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  static getTasks(): Task[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  static saveTasks(tasks: Task[]) {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(tasks));
  }

  static getAuth(): AuthState | null {
    const data = localStorage.getItem(this.AUTH_KEY);
    return data ? JSON.parse(data) : null;
  }

  static saveAuth(auth: AuthState) {
    localStorage.setItem(this.AUTH_KEY, JSON.stringify(auth));
  }

  static clearAuth() {
    localStorage.removeItem(this.AUTH_KEY);
  }

  static async login(username: string, password: string): Promise<AuthState> {
    await this.delay();
    
    if (username === 'test' && password === 'test123') {
      const auth: AuthState = {
        isAuthenticated: true,
        token: `fake-jwt-token-${Date.now()}`,
        user: { username }
      };
      this.saveAuth(auth);
      return auth;
    }
    
    throw new Error('Invalid credentials');
  }

  static async fetchTasks(): Promise<Task[]> {
    await this.delay();
    return this.getTasks();
  }

  static async createTask(task: Omit<Task, 'id' | 'createdAt'>): Promise<Task> {
    await this.delay();
    const tasks = this.getTasks();
    const newTask: Task = {
      ...task,
      id: `task-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      createdAt: new Date().toISOString()
    };
    tasks.push(newTask);
    this.saveTasks(tasks);
    return newTask;
  }

  static async updateTask(id: string, updates: Partial<Task>): Promise<Task> {
    await this.delay();
    const tasks = this.getTasks();
    const index = tasks.findIndex(t => t.id === id);
    if (index === -1) throw new Error('Task not found');
    
    tasks[index] = { ...tasks[index], ...updates };
    this.saveTasks(tasks);
    return tasks[index];
  }

  static async deleteTask(id: string): Promise<void> {
    await this.delay();
    const tasks = this.getTasks();
    const filtered = tasks.filter(t => t.id !== id);
    this.saveTasks(filtered);
  }
}

export default MockAPI;