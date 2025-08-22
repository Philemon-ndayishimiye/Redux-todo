import { createSlice } from "@reduxjs/toolkit";
import type { TODOS } from "../../type/TodoType";
import type { PayloadAction } from "@reduxjs/toolkit";

// first create initial state for your app

const initialState: TODOS = {
  Todos: [],
};

// create slice

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<{ title: string }>) => {
      state.Todos.push({ id: Date.now(), complete: false, ...action.payload });
    },

    removeTodo: (state, action: PayloadAction<number>) => {
      state.Todos = state.Todos.filter((todo) => todo.id !== action.payload);
    },

    toggleComplete: (state, action: PayloadAction<number>) => {
      state.Todos = state.Todos.map((todo) => {
        if (todo.id === action.payload) {
          return {
            ...todo,
            complete: !todo.complete,
          };
        } else {
          return todo;
        }
      });
    },
  },
});

// export our reducers and actions

export const { addTodo, removeTodo, toggleComplete } = todoSlice.actions;

export default todoSlice.reducer;
