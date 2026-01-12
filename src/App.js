import { useState } from "react"
import TodoForm from "./TodoForm"
import TodoList from "./TodoList"

export default function App() {
  const [todos, setTodos] = useState([])
  const [id, setId] = useState(1)

  const addTodo = (text) => {
    setTodos([...todos, { 
      id: id, 
      text: text, 
      done: false }])
    setId(id + 1)
  }

  const deleteTodo = (todoId) => {
    setTodos(todos.filter(t => t.id !== todoId))
  }

  const toggleTodo = (todoId) => {
    const newTodos = []

    for (let i = 0; i < todos.length; i++) {
      if (todos[i].id === todoId) {
        newTodos.push({
          id: todos[i].id,
          text: todos[i].text,
          done: !todos[i].done
        })
      } else {
        newTodos.push(todos[i])
      }
    }
    setTodos(newTodos)
  }
  return (
    <div className="app">
      <h1>ToDo List</h1>
      <TodoForm 
        addTodo={addTodo} />
      <TodoList 
        todos={todos}
        deleteTodo={deleteTodo} 
        toggleTodo={toggleTodo} />
    </div>
  )
}
