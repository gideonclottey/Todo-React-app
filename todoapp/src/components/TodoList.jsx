import TodoItems from "./TodoItems";
import style from "./todolist.module.css";
export default function TodoList({ todos, setTodos }) {
  return (
    <div className={style.list}>
      {todos.map((item) => (
        <TodoItems
          key={item.name}
          item={item}
          todos={todos}
          setTodos={setTodos}
        />
      ))}
    </div>
  );
}
