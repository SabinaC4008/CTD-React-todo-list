import TodoForm from '../features/Todos/TodoForm.jsx';
import TodoList from '../features/Todos/TodoList/TodoList.jsx';
import SortBy from '../shared/SortBy.jsx';
import { useEffect, useReducer } from 'react';
import useDebounce from '../utils/useDebounce.js';
import FilterInput from '../shared/FilterInput.jsx';
import { initialTodoState, TODO_ACTIONS, todoReducer } from '../reducers/todoReducer.js';
import { useAuth } from '../contexts/AuthContext.jsx';
import { useSearchParams } from "react-router"
import StatusFilter from '../shared/StatusFilter.jsx';
import errorLogo from '../assets/error-svgrepo-com.svg';
import DOMPurify from 'dompurify';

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
  const [searchParams, setSearchParams] = useSearchParams(); 

  const statusFilter = searchParams.get('status') || 'all';
  const pageParam = parseInt(searchParams.get('page') ?? '0', 10);
  const limitParam = parseInt(searchParams.get('limit') ?? '99', 10);
  const page = Number.isFinite(pageParam) && pageParam >= 0 ? pageParam : 0;
  const limit = Number.isFinite(limitParam) && limitParam > 0 ? limitParam : 99;

  const errorLogoIcon = DOMPurify.sanitize(errorLogo);

  useEffect(
    () => {
      if(token){
        (async function fetchTodos(){
          try{
            const paramsObject = {
              sortBy,
              sortDirection,
              page: String(page),
              limit: String(limit)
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
          }
        })();
      }

    }, [token, sortBy, sortDirection, debouncedFilterTerm, limit, page]);




  async function addTodo(todoTitle) {
    const originalTodo = todoList;
    const newTodo = {
      id: Date.now(), 
      title: todoTitle, 
      isCompleted: false
    };

    const newTodoList = [newTodo, ...todoList]
    console.log(newTodoList)
    dispatch({
      type: TODO_ACTIONS.ADD_TODO_START,
      todoList:   newTodoList, 
      payload: {
        todoList: newTodoList
      }
    })
    console.log(todoList)
   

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
        console.log(data)
        console.log(todoList)
        const newTaskList = newTodoList.map(todo => todo.id === newTodo.id ? {...todo, id : data.id} : todo)
        console.log(newTaskList)
        dispatch({
          type: TODO_ACTIONS.ADD_TODO_SUCCESS, 
          todoList: newTaskList,
          payload: {
            todoList: data, 
          }
        })
     

    }

  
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

   
    const response = await fetch(`/api/tasks/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({title: originalTodo.title, isCompleted: !originalTodo.isCompleted}),
      headers: {'X-CSRF-TOKEN': token, 'Content-Type': 'application/json'},
      credentials: 'include',
    });

     if(!response.ok){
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

  }





  async function updateTodo(editedTodo){
    const originalTodoList = todoList; 

    const updateTodos = todoList.map(todo => todo.id == editedTodo.id ? editedTodo : todo);

    dispatch({
      type: TODO_ACTIONS.UPDATE_TODO_START, 
      todoList: updateTodos,
    }); 


   
    const response = await fetch(`/api/tasks/${editedTodo.id}`, {
      method: 'PATCH',
      body: JSON.stringify({title: editedTodo.title, isCompleted: editedTodo.isCompleted}),
      headers: {'X-CSRF-TOKEN': token, 'Content-Type': 'application/json'},
      credentials: 'include',
    });

     if(!response.ok){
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
  }

  const handlePageChange = (nextPage) => {
    const safePage = Math.max(0, nextPage);
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', String(safePage));
    nextParams.set('limit', String(limit));
    setSearchParams(nextParams);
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
  <div className='flex flex-col gap-4 items-center justify-center p-4 md:gap-8'>
    {error && <div className='flex flex-row gap-2'>
      <div className="mt-5 bg-red-700 border-2 py-1 px-5 rounded-2xl text-lg flex flex-row gap-2"><img src={errorLogoIcon} alt="Error Icon" className="w-4 h-4"/>{error} hi</div><button onClick={handleDismiss} className=' w-1/2 bg-red-800 rounded-3xl py-1 px-4 border-2 hover:bg-custom-yellow'>Dismiss Button</button>
    </div>}

    <TodoForm onAddTodo={addTodo} />

    <SortBy sortBy={sortBy} sortDirection={sortDirection} 
    onSortByChange={(event) => {dispatch({type: TODO_ACTIONS.SET_SORT, newSortBy: event.target.value, newSortDirection: sortDirection});}} 
    onSortDirectionChange={(event) => {dispatch({type: TODO_ACTIONS.SET_SORT, newSortBy: sortBy, newSortDirection: event.target.value});}} 
    />

    {filterError && <div><p>{filterError}</p>
      <div className='flex flex-col gap-4 md:flex-row md:w-full'>

        <button onClick={() => {dispatch({
          type: TODO_ACTIONS.CLEAR_FILTER_ERROR
          });}} 
          className=' w-1/2 bg-custom-teal rounded-3xl py-1 px-4 border-2 hover:bg-custom-yellow'>
          Clear Filter Error
        </button>

        <button 
          onClick={handleReset} 
          className='w-1/2 bg-custom-teal rounded-3xl py-1 px-4 border-2 hover:bg-custom-yellow'>
          Reset Filters
        </button>
      </div>
    </div>}
    <StatusFilter />
    <FilterInput filterTerm={filterTerm} onFilterChange={handleFilterChange}/>
    <div>{isTodoListLoading ? 'Task List is loading...' : ''}</div>

    {/*Start of List*/}
    <TodoList todoList={todoList} onCompleteTodo = {completeTodo} onUpdateTodo={updateTodo} dataVersion={dataVersion} statusFilter={statusFilter}/>
    <div className='flex flex-row gap-3 w-full md:w-1/4'>
      <button type='button' onClick={() => handlePageChange(page - 1)} disabled={page === 0} 
        className=' w-1/2 bg-custom-teal rounded-3xl py-1 px-4 border-2 hover:bg-custom-yellow disabled:bg-custom-teal/50' >
        Previous
      </button>
      <button type='button' onClick={() => handlePageChange(page + 1)} 
        className=' w-1/2 bg-custom-teal rounded-3xl py-1 px-4 border-2 hover:bg-custom-yellow'>
        Next
      </button>
    </div>
  </div>
  );
}

export default TodosPage;