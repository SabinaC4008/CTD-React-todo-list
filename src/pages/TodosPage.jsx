import TodoForm from '../features/Todos/TodoForm.jsx';
import TodoList from '../features/Todos/TodoList/TodoList.jsx';
import SortBy from '../shared/SortBy.jsx';
import { useEffect, useState, useCallback, useReducer } from 'react';
import useDebounce from '../utils/useDebounce.js';
import FilterInput from '../shared/FilterInput.jsx';
import { initialTodoState, TODO_ACTIONS, todoReducer } from '../reducers/todoReducer.js';
import { useAuth } from '../contexts/AuthContext.jsx';
import { Link } from 'react-router';

function TodosPage(){
  const [state, dispatch] = useReducer(todoReducer, initialTodoState); 
  const {
    todoList,
    error,
    isTodoListLoading,
    sortBy,
    sortDirection,
    filterTerm,
    dataVersion,
    filterError
  } = state;
  const debouncedFilterTerm = useDebounce(filterTerm, 300);

  const {token} = useAuth();


  useEffect(
    () => {
      if(token){
        (async function fetchTodos(){
          try{
            const paramsObject = {
              sortBy,
              sortDirection,
              limit: 100
            };
            if(debouncedFilterTerm){
              paramsObject.find = debouncedFilterTerm;
            }
            const params = new URLSearchParams(paramsObject);
            dispatch({type: TODO_ACTIONS.FETCH_START}); 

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
            console.log('todo page', list)
            dispatch({type: TODO_ACTIONS.FETCH_SUCCESS, todoList: list.tasks, payload: {list}})
          } catch (error){

            if(debouncedFilterTerm || sortBy !== 'createdAt' || sortDirection !== 'desc'){
              dispatch({
                type: TODO_ACTIONS.FETCH_ERROR, 
                payload: {
                  message: `Error filtering/sorting todos: ${error.message}`, 
                  isFilterError: true,
                }, 
              });
            } else{
              dispatch({
                type: TODO_ACTIONS.FETCH_ERROR, 
                payload: {
                  message: `Error fetching todos: ${error.message} `, 
                  isFilterError: false,
                }, 
              }); 
            }
          } finally{ //might need to delete this
            //setIsTodoListLoading(false);
          }
        })();
      }

    }, [token, sortBy, sortDirection, debouncedFilterTerm]);




  async function addTodo(todoTitle) {
    const originalTodo = todoList;
    const newTodo = {
      id: Date.now(), 
      title: todoTitle, 
      isCompleted: false
    };

    const newTodoList = [newTodo, ...todoList]
    dispatch({
      type: TODO_ACTIONS.ADD_TODO_START,
      todoList:   newTodoList, 
      payload: {
        todoList: newTodoList
      }
    })
    //setIsTodoListLoading(true); 

    const response = await fetch(`/api/tasks?page=0&limit=99`, {
      method: 'POST',
      body: JSON.stringify({title: todoTitle, isCompleted: false}),
      headers: {'X-CSRF-TOKEN': token, 'Content-Type': 'application/json'},
      credentials: 'include',
    });


    if(!response.ok){
      dispatch(
        {
          type: TODO_ACTIONS.ADD_TODO_ERROR,
          todoList: originalTodo, 
          payload: {
            message: `Error Has Occurred with Adding Task`, 
            todoList: originalTodo
          }
        }
      )
      } else {
        const data = await response.json()

        dispatch({
          type: TODO_ACTIONS.ADD_TODO_SUCCESS, 
          todoList: data.tasks,
          payload: {
            todoList: data, 
          }
        })
      //setError('Error Has Occurred with Adding Task');
      //setTodoList(previous => previous.filter(todo => todo.id !== newTodo.id))

    }

    
    //setTodoList(previous => previous.map(todo => todo.id === newTodo.id ? {...todo, id : data.id} : todo))
    //invalidateCache();
    //setIsTodoListLoading(false);
  }




  async function completeTodo(id){
    const originalTodo = todoList.find(todo => todo.id === id);
    const originalTodoList = todoList; 
    const updatedtodoList = todoList.map(todo => 
      todo.id == id ? {...todo, isCompleted: true} : todo
    );
    dispatch({
      type: TODO_ACTIONS.COMPLETE_TODO_START, 
      todoList: updatedtodoList, 
      payload: {
        todoList: updatedtodoList, 
      }
    })

    //setIsTodoListLoading(true); 
    const response = await fetch(`/api/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({title: originalTodo.title, isCompleted: !originalTodo.isCompleted}),
      headers: {'X-CSRF-TOKEN': token, 'Content-Type': 'application/json'},
      credentials: 'include',
    });

     if(!response.ok){
      //setError('Error Has Occurred with Completing Task');
      //setTodoList(todoList.map(todo => todo.id == id ? originalTodo : todo));
      dispatch({
        type: TODO_ACTIONS.COMPLETE_TODO_ERROR, 
        todoList: originalTodoList,
        payload: {
          message: 'Error Has Occurred with Completing Task', 
          todoList: originalTodoList,
        }
      });

    } else {
      dispatch({
        type: TODO_ACTIONS.COMPLETE_TODO_SUCCESS
      });
    }

    //invalidateCache();
    //setIsTodoListLoading(false);
  }





  async function updateTodo(editedTodo){
    const originalTodo = todoList.find(todo => todo.id === editedTodo.id);
    const originalTodoList = todoList; 

    const updateTodos = todoList.map(todo => todo.id == editedTodo.id ? editedTodo : todo);
    //setTodoList(updateTodos);
    dispatch({
      type: TODO_ACTIONS.UPDATE_TODO_START, 
      todoList: updateTodos,
    }); 


    //setIsTodoListLoading(true); 
    const response = await fetch(`/api/tasks/${editedTodo.id}`, {
      method: 'PATCH',
      body: JSON.stringify({title: editedTodo.title, isCompleted: editedTodo.isCompleted}),
      headers: {'X-CSRF-TOKEN': token, 'Content-Type': 'application/json'},
      credentials: 'include',
    });

     if(!response.ok){
      //setError('Error Has Occurred with Updating Task');
      //setTodoList(todoList.map(todo => todo.id == editedTodo.id ?  originalTodo : todo));
      dispatch({
        type: TODO_ACTIONS.UPDATE_TODO_ERROR, 
        todoList: originalTodoList,
        payload: {
          message: 'Error Has Occurred with Updating Task'
        },
      }); 
    } else {
      dispatch({
        type: TODO_ACTIONS.UPDATE_TODO_SUCCESS,
      }); 
    }
    //invalidateCache();
    //setIsTodoListLoading(false);

  }






  
  function handleDismiss(){
    dispatch({
      type: TODO_ACTIONS.CLEAR_ERROR, 
    });
  }

  function handleFilterChange(update){
    dispatch({type: TODO_ACTIONS.SET_FILTER, newFilterTerm: update});
  }



  const handleReset = () => {
    dispatch({type: TODO_ACTIONS.RESET_FILTERS});
  }

  return (
  <>
  {console.log(todoList)}
    <div>{error}<button onClick={handleDismiss}>Dismiss Button</button></div>
    <Link to='/profile'>Profile</Link>
    <div>{isTodoListLoading ? 'Task List is loading...' : ''}</div>
    <SortBy sortBy={sortBy} sortDirection={sortDirection} onSortByChange={(event) => {dispatch({type: TODO_ACTIONS.SET_SORT, newSortBy: event.target.value, newSortDirection: sortDirection});}} onSortDirectionChange={(event) => {dispatch({type: TODO_ACTIONS.SET_SORT, newSortBy: sortBy, newSortDirection: event.target.value});}} />
    {filterError && <div><p>{filterError}</p>
      <button onClick={() => {dispatch({
        type: TODO_ACTIONS.CLEAR_FILTER_ERROR
      });}}>Clear Filter Error</button>
      <button onClick={handleReset}>Reset Filters</button>
    </div>}
    <FilterInput filterTerm={filterTerm} onFilterChange={handleFilterChange}/>
    <TodoForm onAddTodo={addTodo} />
    <TodoList todoList={todoList} onCompleteTodo = {completeTodo} onUpdateTodo={updateTodo} dataVersion={dataVersion}/>
  </>
  );
}

export default TodosPage;