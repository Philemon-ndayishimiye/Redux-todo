import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../feature/TodoSlice";

export const todoStore = configureStore({
  reducer: {
    todos: todoReducer,
  },
});

export type RootState = ReturnType<typeof todoStore.getState>;
