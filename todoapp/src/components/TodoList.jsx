import TodoItems from "./TodoItems";
import style from './todolist.module.css'
export default function TodoList({todos}) {
  return (
    <div className={style.list}>

      {todos.map((item) => (
        <TodoItems key={item} item={item} />
      ))}
    </div>
  );
}
