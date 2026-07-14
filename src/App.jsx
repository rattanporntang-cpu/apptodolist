import { useState } from "react";

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Create
  const addTodo = () => {
    if (input.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      text: input,
    };

    setTodos([...todos, newTodo]);
    setInput("");
  };

  // Update
  const updateTodo = () => {
    setTodos(
      todos.map((todo) =>
        todo.id === editingId ? { ...todo, text: input } : todo
      )
    );

    setEditingId(null);
    setInput("");
  };

  // Delete
  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // Edit
  const editTodo = (todo) => {
    setEditingId(todo.id);
    setInput(todo.text);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Todo List CRUD</h1>

      <input
        type="text"
        placeholder="เพิ่มรายการ..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      {editingId === null ? (
        <button onClick={addTodo}>เพิ่ม</button>
      ) : (
        <button onClick={updateTodo}>บันทึก</button>
      )}

      <hr />

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}

            <button
              onClick={() => editTodo(todo)}
              style={{ marginLeft: "10px" }}
            >
              แก้ไข
            </button>

            <button
              onClick={() => deleteTodo(todo.id)}
              style={{ marginLeft: "5px" }}
            >
              ลบ
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;