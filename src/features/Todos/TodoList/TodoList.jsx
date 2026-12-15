import { useMemo } from "react";
import TodoListItem from "./TodoListItem";

function TodoList ({todoList, onCompleteTodo, onUpdateTodo, dataVersion, statusFilter}) {
  const filteredTodoList = useMemo(() => {
    let filtered; 
    switch(statusFilter){
      case 'active': 
        filtered = todoList.filter(item => item.isCompleted != true);
        break;
      case 'completed': 
        filtered = todoList.filter(item => item.isCompleted);
        break;
      case 'all': 
      default:             
        filtered = todoList; 
        break;
    }
    const result = {version : dataVersion, todos : filtered}
    return result;
  }, [todoList, dataVersion, statusFilter]);

  const getEmptyMessage = () => {
    switch (statusFilter) {
      case 'active':
        return 'There are currenlty no active tasks.';
      case 'completed':
        return 'There are currenlty no completed tasks.';
      case 'all':
      default:
        return 'There are currenlty no tasks.';
    }
  };

  return (
    <>
    {(filteredTodoList.todos).length == 0 ? <p>{getEmptyMessage()}</p> : (
      <ul>
        {filteredTodoList.todos.map(todo => <TodoListItem key={todo.id} todo={todo} onCompleteTodo={onCompleteTodo} onUpdateTodo={onUpdateTodo} />)}
      </ul>)}
    </>
  );
}

export default TodoList;