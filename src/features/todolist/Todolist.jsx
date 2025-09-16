import React, { useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addTodo, deleteTodo, markDone, markUndo } from "./todolistSlice";

function Todolist() {
  const { todos } = useSelector((state) => state.todoR);
  const dispatch = useDispatch();
  const [filter, setFilter] = useState("all");
  const inputRef = useRef();

  
  const filteredTodos =
    filter === "all"
      ? todos
      : filter === "completed"
      ? todos.filter((t) => t.completed)
      : todos.filter((t) => !t.completed);

  return (
    <div className="border border-4 p-2 m-2 border-info">
      <h1>Todolist</h1>

     
      <input type="text" ref={inputRef} />
      <button
        onClick={() => {
          const value = inputRef.current.value.trim();
          if (value) {
            dispatch(addTodo(value));
            inputRef.current.value = "";
          }
        }}
      >
        Add Todo
      </button>

      
      <div className="m-2">
        <button onClick={() => setFilter("all")}>All</button>
        <button onClick={() => setFilter("pending")}>Pending</button>
        <button onClick={() => setFilter("completed")}>Completed</button>
      </div>

      
      <h2>{filter.toUpperCase()} TASKS</h2>
      {filteredTodos.map((todo) => (
        <div
          key={todo.id}
          style={{
            display: "flex",
            justifyContent: "space-between",
            margin: "5px",
            padding: "5px",
            border: "1px solid black",
            backgroundColor: todo.completed ? "lightgreen" : "lightcoral",
          }}
        >
          <span>{todo.title}</span>
          <div>
            {!todo.completed && (
              <button onClick={() => dispatch(markDone(todo.id))}>Done</button>
            )}
            {todo.completed && (
              <button onClick={() => dispatch(markUndo(todo.id))}>Undo</button>
            )}
            <button onClick={() => dispatch(deleteTodo(todo.id))}>Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Todolist;
