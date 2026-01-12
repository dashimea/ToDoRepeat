import TodoItem from "./TodoItem"

export default function TodoList({ todos, deleteTodo, toggleTodo }) {
  if (todos.length === 0) {
    return <p className="empty">Список задач пуст</p>
  }

  return (
    <div>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleTodo={toggleTodo}/>
      ))}
    </div>
  )
}
