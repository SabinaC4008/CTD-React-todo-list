import { useState } from "react";
import TextInputWithLabel from "../../../shared/TextInputWithLabel";
import { isValidTodoTitle } from "../../../utils/todoValidation";

function TodoListItem ({todo, onCompleteTodo, onUpdateTodo}) {
  const [isEditing, setIsEditing] = useState(false);
  const [workingTitle, setWorkingTitle] = useState(todo.title);
  const handleCancel = () => {
    setWorkingTitle(todo.title);
    setIsEditing(false);
  }
  const handleEdit = (event) => {
    setWorkingTitle(event.target.value);
  }

  const handleUpdate = (event) => {
    if(!isEditing){
      return;
    }
    event.preventDefault(); 
    onUpdateTodo({...todo, title: workingTitle});
    setIsEditing(false);
  }

  return (
    <li>
      <form onSubmit={handleUpdate}>
        {isEditing ? (<div className="flex flex-col gap-2">
        <TextInputWithLabel value={workingTitle} onChange={handleEdit}/>
        <button 
          type='button' 
          onClick={handleCancel} 
          className="border-2 text-center bg-custom-teal rounded-3xl hover:bg-custom-yellow px-8 py-1">
          Cancel
        </button>
        <button 
          type='button' 
          onClick={handleUpdate} 
          disabled={!isValidTodoTitle(workingTitle)} className="text-center border-2 bg-custom-teal rounded-3xl px-8 py-1 hover:bg-custom-yellow disabled:bg-custom-teal/50">
          Update
        </button>
        </div>):
        (<div className="flex flex-row gap-2">
          <label>
            <input type="checkbox" 
            id={`checkbox${todo.id}`}
            checked={todo.isCompleted}
            onChange={() => onCompleteTodo(todo.id)} 
            className="accent-custom-teal"/>
          </label>

          <span onClick={() => {setIsEditing(true)}}>{todo.title}</span>
        </ div>) }
      </form>
    </li>)
}

export default TodoListItem; 