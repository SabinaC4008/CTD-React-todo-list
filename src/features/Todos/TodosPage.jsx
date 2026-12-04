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
            headers: {'X-CSRF-TOKEN': token,},
            credentials: 'include',
          });
          if(response.status === 401){
            throw new Error('Unauthorized'); 
          } else if (response.status !== 200){
            throw new Error(response.status)
          }
          const list = await response.json();
          setTodoList(list.tasks)
        } catch (error){
          console.error(error.message);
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
      body: JSON.stringify({title: todoTitle, isCompleted: false}),
      headers: {'X-CSRF-TOKEN': token, 'Content-Type': 'application/json'},
      credentials: 'include',
    });


    if(!response.ok){
      setError('Error Has Occurred with Adding Task');
      console.log('hi')
      console.log(token)

      setTodoList(previous => previous.map(todo => todo.id === newTodo.id ? null : todo))

    }

    const data = await response.json()
  
    setTodoList(previous => previous.map(todo => todo.id === newTodo.id ? {...todo, id : data.id} : todo))

    setIsTodoListLoading(false);
  }

  async function completeTodo(id){
    const originalTodo = todoList.find(todo => todo.id === id);

    const updatedtodoList = todoList.map(todo => 
      todo.id == id ? {...todo, isCompleted: true} : todo
    );
    setTodoList(updatedtodoList);
    console.log(originalTodo)

    setIsTodoListLoading(true); 
    const response = await fetch(`/api/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({title: originalTodo.title, isCompleted: !originalTodo.isCompleted}),
      headers: {'X-CSRF-TOKEN': token, 'Content-Type': 'application/json'},
      credentials: 'include',
    });

     if(!response.ok){
      setError('Error Has Occurred with Completing Task');
      console.log('hi')
      console.log(token)

      setTodoList(todoList.map(todo => todo.id == id ? originalTodo : todo));
    }

    console.log(response.status)
    setIsTodoListLoading(false);
  }


  async function updateTodo(editedTodo){
    const originalTodo = todoList.find(todo => todo.id === editedTodo.id);

    const updateTodos = todoList.map(todo => todo.id == editedTodo.id ? editedTodo : todo);
    setTodoList(updateTodos);

    setIsTodoListLoading(true); 
    const response = await fetch(`/api/tasks/${editedTodo.id}`, {
      method: 'PATCH',
      body: JSON.stringify({title: editedTodo.title, isCompleted: editedTodo.isCompleted}),
      headers: {'X-CSRF-TOKEN': token, 'Content-Type': 'application/json'},
      credentials: 'include',
    });

     if(!response.ok){
      setError('Error Has Occurred with Updating Task');
      console.log('hi')
      console.log(token)

      setTodoList(todoList.map(todo => todo.id == editedTodo.id ?  originalTodo : todo));
    }
    
    console.log(response.status)
    setIsTodoListLoading(false);

  }

  return (
  <>
    <div>{error}</div>
    <div>{isTodoListLoading ? 'Task List is loading...' : ''}</div>
    <TodoForm onAddTodo={addTodo} />
    <TodoList todoList={todoList} onCompleteTodo = {completeTodo} onUpdateTodo={updateTodo} />
  </>
  );
}

export default TodosPage;