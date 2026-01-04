import style from "./todoitem.module.css";

export default function TodoItems({ item, todos, setTodos }) {
  function handleDelete(item) {
    console.log("delete button clicked  ", item);
    setTodos(todos.filter((todo) => todo != item));
  }

  function handleClick(name) {
    const newArray = todos.map((todo) =>
      todo.name === name ? { ...todo, done: !todo.done } : todo
    );
    setTodos(newArray);
  }

  const completedName = item.done ? style.completed : "";
  return (
    <div className={style.item}>
      <div className={style.itemName}>
        <span className={completedName} onClick={() => handleClick(item.name)}>
          {item.name}{" "}
        </span>

        <span>
          <button
            onClick={() => handleDelete(item)}
            className={style.deleteButton}
          >
            X
          </button>
        </span>
      </div>

      <hr className={style.line} />
    </div>
  );
}
