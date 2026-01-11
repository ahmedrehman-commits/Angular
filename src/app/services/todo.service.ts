import { Injectable } from '@angular/core';
import { Todo } from '../models/todo.model';

@Injectable({
  providedIn: 'root'
})
export class TodoService {
  private todos: Todo[] = [];
  private nextId = 1;

  constructor() {
    // TODO: Replace with RxJS BehaviorSubject
    // private todosSubject = new BehaviorSubject<Todo[]>([]);
    // public todos$ = this.todosSubject.asObservable();
  }

  // TODO: Convert to Observable-based methods using RxJS
  // Example: getTodos(): Observable<Todo[]> { return this.todos$; }
  
  getTodos(): Todo[] {
    return [...this.todos];
  }

  addTodo(title: string): Todo {
    const newTodo: Todo = {
      id: this.nextId++,
      title: title.trim(),
      completed: false,
      createdAt: new Date()
    };
    this.todos.push(newTodo);
    // TODO: this.todosSubject.next([...this.todos]);
    return newTodo;
  }

  toggleTodo(id: number): void {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = !todo.completed;
      // TODO: this.todosSubject.next([...this.todos]);
    }
  }

  deleteTodo(id: number): void {
    this.todos = this.todos.filter(t => t.id !== id);
    // TODO: this.todosSubject.next([...this.todos]);
  }

  updateTodo(id: number, title: string): void {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.title = title.trim();
      // TODO: this.todosSubject.next([...this.todos]);
    }
  }

  // TODO: Add RxJS operators for filtering:
  // getCompletedTodos(): Observable<Todo[]>
  // getActiveTodos(): Observable<Todo[]>
  // filterTodos(filter: 'all' | 'active' | 'completed'): Observable<Todo[]>
  
  getCompletedTodos(): Todo[] {
    return this.todos.filter(t => t.completed);
  }

  getActiveTodos(): Todo[] {
    return this.todos.filter(t => !t.completed);
  }

  // TODO: Add RxJS debounceTime for search:
  // searchTodos(query: string): Observable<Todo[]>
  searchTodos(query: string): Todo[] {
    if (!query.trim()) {
      return this.todos;
    }
    return this.todos.filter(t => 
      t.title.toLowerCase().includes(query.toLowerCase())
    );
  }
}
