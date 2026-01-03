import style from "./todoitem.module.css";

export default function TodoItems({ item, todos, setTodos }) {
  function handleDelete(item) {
    console.log("delete button clicked  ", item);
    setTodos(todos.filter((todo) => todo != item));
  }
  return (
    <div className={style.item}>
      <div className={style.itemName}>
        {item}{" "}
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
