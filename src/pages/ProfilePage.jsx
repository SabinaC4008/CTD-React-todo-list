import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';


export default function ProfilePage() {
  const {name, token} = useAuth(); 
  const [stats, setStats] = useState({});
  const [error, setError] = useState(''); 
  const [loading, setLoading] = useState(true);

  useEffect(
    () => { //come back to this
      (async function fetchStats(){
        if(token){
          try {
            const params = new URLSearchParams({
            limit: 100,
            })
            const response = await fetch(`/api/tasks?${params.toString()}`, {
              headers: {'X-CSRF-TOKEN': token,},
              credentials: 'include',
            });
            if (response.status === 401) {
              throw new Error('Unauthorized');
            }
            if (!response.ok) {
              throw new Error('Failed to fetch todos');
            }
            const list = await response.json();
            console.log(list)
            const total = list.tasks.length; 
            const completed = list.tasks.filter(item => item.isCompleted != true).length;
            const active = total - completed; 
            setStats({total, completed, active});
          } catch (error){
            setError(`Error loading statistics: ${error.message}`);
          } finally {
            setLoading(false);
          }
        }
      })();
  }, [token])
  return <>
  <h1>Hello, {name}</h1>
  {error}
  {loading && "Loading..."}
  <h1>User Stats</h1>
  <ul>
    <li>Total: {stats.total} </li>
    <li>Completed: {stats.completed} </li>
    <li>Active: {stats.active} </li>
    {stats.total > 0 && <li>Completed Percentage: {(stats.completed/stats.total).toFixed(2) * 100} %</li>}
  </ul>
  </>
}