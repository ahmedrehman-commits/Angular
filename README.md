# Todo List App - RxJS Learning Project 📝

A simple, clean todo list application that's perfect for learning and integrating RxJS concepts incrementally.

## Features

- ✅ Add, edit, delete todos
- ✅ Mark todos as complete/incomplete
- ✅ Search todos
- ✅ Filter by status (all, active, completed)
- ✅ View statistics (total, active, completed)
- ✅ Double-click to edit todos
- ✅ Clean, modern UI

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open `http://localhost:4200` in your browser

## RxJS Integration Guide

This app is structured to make it easy to add RxJS concepts step by step. Look for `TODO` comments in the code that show exactly where to add RxJS features.

### Step-by-Step RxJS Integration:

#### 1. **Replace Arrays with Observables**
   - Convert `TodoService` to use `BehaviorSubject` instead of arrays
   - Expose `Observable<Todo[]>` for components to subscribe to
   - Location: `src/app/services/todo.service.ts`

#### 2. **Add Reactive Search**
   - Use `debounceTime()` and `distinctUntilChanged()` for search input
   - Prevent excessive filtering on every keystroke
   - Location: `src/app/todo-list/todo-list.component.ts` - `onSearchChange()`

#### 3. **Combine Multiple Streams**
   - Use `combineLatest()` to combine todos, search query, and filter
   - Automatically update filtered list when any stream changes
   - Location: `src/app/todo-list/todo-list.component.ts` - `applyFilter()`

#### 4. **Reactive Statistics**
   - Use `map()` and `scan()` to calculate stats reactively
   - Update automatically when todos change
   - Location: `src/app/todo-list/todo-list.component.ts` - `getStats()`

#### 5. **Async Operations**
   - Use `switchMap()` for API calls (if you add backend)
   - Handle loading states with RxJS
   - Cancel previous requests automatically

#### 6. **Proper Cleanup**
   - Use `takeUntil()` with a Subject for subscription cleanup
   - Prevent memory leaks
   - Location: `ngOnDestroy()` in component

#### 7. **Advanced Features**
   - Add real-time updates with WebSocket + RxJS
   - Use `retry()` for failed API calls
   - Use `catchError()` for error handling
   - Add optimistic updates with RxJS

## Project Structure

```
src/
├── app/
│   ├── models/
│   │   └── todo.model.ts          # Todo interface
│   ├── services/
│   │   └── todo.service.ts        # Todo service (ready for RxJS)
│   ├── todo-list/
│   │   ├── todo-list.component.ts # Main component (ready for RxJS)
│   │   ├── todo-list.component.html
│   │   └── todo-list.component.css
│   ├── app.component.ts
│   └── app.module.ts
```

## Learning Path

1. **Start Simple**: Use the app as-is to understand the basic functionality
2. **Add BehaviorSubject**: Replace arrays with reactive state management
3. **Add Operators**: Start with `debounceTime` for search
4. **Combine Streams**: Use `combineLatest` for filtering
5. **Advanced Patterns**: Add `switchMap`, `retry`, error handling
6. **Real-world**: Add API integration, WebSocket, etc.

## Tips

- Read the TODO comments in the code - they show exactly where to add RxJS
- Start with one feature at a time
- Test each change before moving to the next
- Use browser DevTools to see subscription behavior
- Check RxJS documentation for operator details

Happy Learning! 🚀
