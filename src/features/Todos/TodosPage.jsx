import TodoForm from './TodoForm.jsx';
import TodoList from './TodoList/TodoList.jsx';
import { useEffect, useState } from 'react';


function TodosPage({token}){
  const [todoList, setTodoList] = useState([]); 
  const [error, setError] = useState(''); 
  const [isTodoListLoading, setIsTodoListLoading ] = useState(false); 

  useEffect(
    () => {
      if(token){
        (async function fetchTodos(){
        try{
          setIsTodoListLoading(true); 
          const response = await fetch(`/api/tasks?page=0&limit=99`, {
            header: {'X-CSRF-TOKEN': token,},
            credentials: 'include',
          });
          if(response.status === 401){
            throw new Error('Unauthorized'); 
          } else if (response.status !== 200){
            throw new Error(response.status)
          }
          const list = await response.json();
          setTodoList(list.message)
        } catch (error){
          console.error(error);
        } finally{
          setIsTodoListLoading(false);
        }
      })();
      }

    }, []);

  async function addTodo(todoTitle) {
    const newTodo = {
      id: Date.now(), 
      title: todoTitle, 
      isCompleted: false
    };
    setTodoList(previous => [newTodo, ...previous]);

    setIsTodoListLoading(true); 
    const response = await fetch(`/api/tasks?page=0&limit=99`, {
      method: 'POST',
      header: {'X-CSRF-TOKEN': token, 'Content-Type': 'application/json'},
      credentials: 'include',
      body: JSON.stringify({title: todoList, isCompleted: false})
    });

    if(!response){
      setError('Nope')
    }

  }
  function completeTodo(id){
    const updatedtodoList = todoList.map(todo => 
      todo.id == id ? {...todo, isCompleted: true} : todo
    );
    setTodoList(updatedtodoList);
  }
  function updateTodo(editedTodo){
    const updateTodos = todoList.map(todo => todo.id == editedTodo.id ? editedTodo : todo);
    setTodoList(updateTodos);
  }

  return (
  <>
    <TodoForm onAddTodo={addTodo} />
    <TodoList todoList={todoList} onCompleteTodo = {completeTodo} onUpdateTodo={updateTodo} />
  </>
  );
}

export default TodosPage;