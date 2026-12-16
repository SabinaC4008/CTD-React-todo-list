import { useRef, useState } from 'react'; 
import TextInputWithLabel from '../../shared/TextInputWithLabel';
import { isValidTodoTitle } from '../../utils/todoValidation';

function TodoForm({onAddTodo}) {
  const [workingTodoTitle, setWorkingTodoTitle] = useState("")
  const inputRef = useRef(); 

  const handleAddTodo = (event) => {
    event.preventDefault(); 
   

    if(workingTodoTitle){
      onAddTodo(workingTodoTitle); 
      setWorkingTodoTitle("");
      inputRef.current.focus(); 
    }
  }

  const handleInputValueChange = (event) => {
    event.preventDefault(); 
    setWorkingTodoTitle(event.target.value);
  }

  return(
    <form className='min-w-screen flex flex-col gap-3 pt-8 md:pb-8 lg:pb-16 md:min-w-1/2 lg:min-w-1/3' onSubmit={handleAddTodo}>
      <TextInputWithLabel labelText={"Todo"} ref={inputRef} value={workingTodoTitle} onChange={handleInputValueChange} elementId={"todoTitle"}/>
      <button type="submit" 
        disabled={!isValidTodoTitle(workingTodoTitle)} 
        className='bg-custom-teal rounded-3xl py-1 px-4 border-2 hover:bg-custom-yellow disabled:bg-custom-teal/50'>
        Add Todo
      </button>
    </form>
  );
}

export default TodoForm;