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
    <div className="border rounded-2xl border-custom-dark-indigo p-3 w-full md:w-1/2">
      <h1 className="text-3xl font-bold font-serif underline text-center pb-3 md:text-4xl">Tasks</h1>
      {(filteredTodoList.todos).length == 0 ? <p className="text-center">{getEmptyMessage()}</p> : (
        <ul className="flex flex-col gap-3 md:gap-6 md:px-10 lg:px-30">
          {filteredTodoList.todos.map(todo => <TodoListItem key={todo.id} todo={todo} onCompleteTodo={onCompleteTodo} onUpdateTodo={onUpdateTodo} />)}
        </ul>)}
    </div>
  );
}

export default TodoList;