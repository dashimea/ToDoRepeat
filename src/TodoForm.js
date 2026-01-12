import { useState } from "react"

export default function TodoForm({ addTodo }) {
  const [text, setText] = useState("")

  function handleChange(e) {
    setText(e.target.value)
  }

  function handleSubmit() {
    if (text !== "") {
      addTodo(text)
      setText("")
    }
  }

  return (
    <div>
      <input value={text} onChange={handleChange} />
      <button onClick={handleSubmit}>Add</button>
    </div>
  )
}
