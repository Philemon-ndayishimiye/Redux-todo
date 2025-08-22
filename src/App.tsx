import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "./app/store/todoStore";
import React, { useState } from "react";
import { addTodo, removeTodo, toggleComplete } from "./app/feature/TodoSlice";

function App() {
  const [title, setTtitle] = useState("");
  const dispatch = useDispatch();
  const Todos = useSelector((state: RootState) => state.todos.Todos);

  const handleAdd = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    dispatch(addTodo({ title }), setTtitle(""));
  };

  console.log(Todos);

  return (
    <div>
      <div className="mt-4 ml-4">
        <form onSubmit={handleAdd} className="flex flex-col gap-5">
          <input
            type="text"
            value={title}
            onChange={(e) => setTtitle(e.target.value)}
            placeholder="Enter your To DO"
            className="w-1/3 border border-gray-500 px-4 py-1 rounded-md"
          />
          <button className="border border-gray-300 px-2 py-1 bg-blue-600 rounded-md w-1/6">
            Add to Do
          </button>
        </form>
      </div>

      <div className="my-[30px] bg-gray-50">
        {Todos.map((todo) => (
          <div key={todo.id}>
            <h1
              className={`${
                todo.complete === true
                  ? "line-through text-black"
                  : "text-gray-500"
              } cursor-pointer`}
              onClick={() => {
                dispatch(toggleComplete(todo.id));
              }}
            >
              {todo.title}
            </h1>
            <button
              onClick={() => {
                dispatch(removeTodo(todo.id));
              }}
              className="border bg-red-500 cursor-pointer"
            >
              delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
