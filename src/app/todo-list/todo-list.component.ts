import { Component, OnInit } from '@angular/core';
import { Todo } from '../models/todo.model';
import { TodoService } from '../services/todo.service';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  todos: Todo[] = [];
  filteredTodos: Todo[] = [];
  newTodoTitle = '';
  searchQuery = '';
  filter: 'all' | 'active' | 'completed' = 'all';
  filterOptions: ('all' | 'active' | 'completed')[] = ['all', 'active', 'completed'];
  editingId: number | null = null;
  editTitle = '';

  constructor(private todoService: TodoService) {}

  ngOnInit() {
    this.loadTodos();
    
    // TODO: Replace with RxJS subscription:
    // this.todoService.todos$.pipe(
    //   map(todos => this.applyFilter(todos, this.filter)),
    //   debounceTime(300) // for search
    // ).subscribe(todos => this.filteredTodos = todos);
  }

  loadTodos() {
    this.todos = this.todoService.getTodos();
    this.applyFilter();
  }

  addTodo() {
    if (this.newTodoTitle.trim()) {
      this.todoService.addTodo(this.newTodoTitle);
      this.newTodoTitle = '';
      this.loadTodos();
      
      // TODO: With RxJS, this would be automatic via subscription
    }
  }

  toggleTodo(id: number) {
    this.todoService.toggleTodo(id);
    this.loadTodos();
    
    // TODO: With RxJS, use tap() operator for side effects
  }

  deleteTodo(id: number) {
    this.todoService.deleteTodo(id);
    this.loadTodos();
    
    // TODO: With RxJS, use filter() operator to remove from stream
  }

  startEdit(todo: Todo) {
    this.editingId = todo.id;
    this.editTitle = todo.title;
  }

  saveEdit(id: number) {
    if (this.editTitle.trim()) {
      this.todoService.updateTodo(id, this.editTitle);
      this.cancelEdit();
      this.loadTodos();
    }
  }

  cancelEdit() {
    this.editingId = null;
    this.editTitle = '';
  }

  applyFilter() {
    let result = [...this.todos];
    
    // Apply search filter
    if (this.searchQuery.trim()) {
      result = this.todoService.searchTodos(this.searchQuery);
    }
    
    // Apply status filter
    switch (this.filter) {
      case 'active':
        result = result.filter(t => !t.completed);
        break;
      case 'completed':
        result = result.filter(t => t.completed);
        break;
    }
    
    this.filteredTodos = result;
    
    // TODO: Replace with RxJS combineLatest or merge:
    // combineLatest([
    //   this.todoService.todos$,
    //   this.searchQuery$,
    //   this.filter$
    // ]).pipe(
    //   map(([todos, query, filter]) => this.applyFilters(todos, query, filter))
    // ).subscribe(filtered => this.filteredTodos = filtered);
  }

  onSearchChange() {
    this.applyFilter();
    
    // TODO: Use RxJS debounceTime to avoid excessive filtering:
    // this.searchQuery$.pipe(
    //   debounceTime(300),
    //   distinctUntilChanged()
    // ).subscribe(query => this.applyFilter());
  }

  setFilter(filterOption: 'all' | 'active' | 'completed') {
    this.filter = filterOption;
    this.onFilterChange();
  }

  onFilterChange() {
    this.applyFilter();
    
    // TODO: Use RxJS distinctUntilChanged to avoid unnecessary updates
  }

  getStats() {
    return {
      total: this.todos.length,
      active: this.todos.filter(t => !t.completed).length,
      completed: this.todos.filter(t => t.completed).length
    };
    
    // TODO: Use RxJS map() and scan() to calculate stats reactively
  }
}
