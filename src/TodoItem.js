export default function TodoItem({ todo, deleteTodo, toggleTodo }) {
    let className = "todo"
    if (todo.done === true) {
        className = "todo done"
    }
    return (
        <div className={className}>
        <span onClick={() => toggleTodo(todo.id)}>
            {todo.text}
        </span>
        <button onClick={() => deleteTodo(todo.id)}>X</button>
        </div>
    )
}
  