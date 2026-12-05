import TodoForm from './TodoForm.jsx';
import TodoList from './TodoList/TodoList.jsx';
import SortBy from '../../shared/SortBy.jsx';
import { useEffect, useState } from 'react';
import useDebounce from '../../utils/useDebounce.js';
import FilterInput from '../../shared/FilterInput.jsx';

function TodosPage({token}){
  const [todoList, setTodoList] = useState([]); 
  const [error, setError] = useState(''); 
  const [isTodoListLoading, setIsTodoListLoading ] = useState(false); 
  const [sortBy, setSortBy] = useState('createdAt'); 
  const [sortDirection, setSortDirection] = useState('desc');

  const [filterTerm, setFilterTerm] = useState(''); 
  const debouncedFilterTerm = useDebounce(filterTerm, 300);



  useEffect(
    () => {
      if(token){
        (async function fetchTodos(){
          try{
            const paramsObject = {
              sortBy,
              sortDirection,
            }
            if(debouncedFilterTerm){
              paramsObject.find = debouncedFilterTerm;
            }
            const params = new URLSearchParams(paramsObject);
            setIsTodoListLoading(true); 
            const response = await fetch(`/api/tasks?${params}`, {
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
            setError('Fetch Failed');
          } finally{
            setIsTodoListLoading(false);
          }
        })();
      }

    }, [token, sortBy, sortDirection, debouncedFilterTerm]);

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

      setTodoList(previous => previous.filter(todo => todo.id !== newTodo.id))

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

    setIsTodoListLoading(true); 
    const response = await fetch(`/api/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({title: originalTodo.title, isCompleted: !originalTodo.isCompleted}),
      headers: {'X-CSRF-TOKEN': token, 'Content-Type': 'application/json'},
      credentials: 'include',
    });

     if(!response.ok){
      setError('Error Has Occurred with Completing Task');
 
      setTodoList(todoList.map(todo => todo.id == id ? originalTodo : todo));
    }

   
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


      setTodoList(todoList.map(todo => todo.id == editedTodo.id ?  originalTodo : todo));
    }
    
    setIsTodoListLoading(false);

  }

  function handleDismiss(){
    setError('');
  }

  function sortHandler (event){
    setSortBy(event.target.value)
  }

  const sortDirectionHandler = (event) => {
    setSortDirection(event.target.value)
  }

  function handleFilterChange(update){
    setFilterTerm(update)
  }

  return (
  <>
    <div>{error}<button onClick={handleDismiss}>Dismiss Button</button></div>
    <div>{isTodoListLoading ? 'Task List is loading...' : ''}</div>
    <SortBy sortBy={sortBy} sortDirection={sortDirection} onSortByChange={sortHandler} onSortDirectionChange={sortDirectionHandler} />
    <FilterInput filterTerm={filterTerm} onFilterChange={handleFilterChange}/>
    <TodoForm onAddTodo={addTodo} />
    <TodoList todoList={todoList} onCompleteTodo = {completeTodo} onUpdateTodo={updateTodo} />
  </>
  );
}

export default TodosPage;