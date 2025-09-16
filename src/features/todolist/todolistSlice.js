import { createSlice } from "@reduxjs/toolkit";

let nextId = 1;

const initialState = {
  todos: [
    { id: nextId++, title: "Get veggies", completed: false },
    { id: nextId++, title: "Go to Goa", completed: false },
    { id: nextId++, title: "Pay bills", completed: false },
  ],
};

export const todolistSlice = createSlice({
  name: "TodolistSlice",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.todos.push({
        id: nextId++,
        title: action.payload,
        completed: false,
      });
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },
    markDone: (state, action) => {
      const todo = state.todos.find((t) => t.id === action.payload);
      if (todo) todo.completed = true;
    },
    markUndo: (state, action) => {
      const todo = state.todos.find((t) => t.id === action.payload);
      if (todo) todo.completed = false;
    },
  },
});

export const { addTodo, deleteTodo, markDone, markUndo } =
  todolistSlice.actions;
export default todolistSlice.reducer;
