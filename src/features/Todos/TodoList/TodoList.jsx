import { useMemo } from "react";
import TodoListItem from "./TodoListItem";

function TodoList ({todoList, onCompleteTodo, onUpdateTodo, dataVersion}) {
  const filteredTodoList = useMemo(() => {
    console.log(`"Recalculating filtered todos (v${dataVersion})"`)
    const filtered = todoList.filter(item => item.isCompleted != true);
    const result = {version : dataVersion, todos : filtered}
    return result;
  }, [todoList, dataVersion]);

  return (
    <>
    {(filteredTodoList.todos).length == 0 ? <p>Add todo above to get started</p> : (
      <ul>
        {filteredTodoList.todos.map(todo => <TodoListItem key={todo.id} todo={todo} onCompleteTodo={onCompleteTodo} onUpdateTodo={onUpdateTodo} />)}
      </ul>)}
    </>
  );
}

export default TodoList;