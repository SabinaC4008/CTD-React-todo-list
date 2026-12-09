import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';


export default function ProfilePage() {
  const {name, token} = useAuth(); 
  const [tasks, setTasks] = useState([]);

  useEffect(
    () => { //come back to this
      (async function fetchStats(){
        const params = new URLSearchParams({
          sortBy: 'createdAt', 
          sortDirection: 'asc', 
          limit: 100, 
          find: ''
        })
        const response = await fetch(`/api/tasks?${params}`, {
          headers: {'X-CSRF-TOKEN': token,},
          credentials: 'include',
        });
        const list = await response.json();
        console.log('profile pages', list);
      })();
  }, [token])
  return <>
  <h1>Hello, {name}</h1>
  <h1>User Stats</h1>
  <ul>
    <li>Total: {}</li>
    <li>Completed:</li>
    <li>Active:</li>
  </ul>
  </>
}