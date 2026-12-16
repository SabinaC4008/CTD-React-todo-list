import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import DOMPurify from 'dompurify';
import errorLogo from '../assets/error-svgrepo-com.svg';
import pictureProfile from '../assets/defaultPic.jpeg'



export default function ProfilePage() {
  const {name, token} = useAuth(); 
  const [stats, setStats] = useState({});
  const [error, setError] = useState(''); 
  const [loading, setLoading] = useState(true);
  const errorLogoIcon = DOMPurify.sanitize(errorLogo);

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
            const total = list.tasks.length; 
            const completed = list.tasks.filter(item => item.isCompleted).length;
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
  return <div className='flex flex-col items-center justify-center text-center gap-3'>
  <h1 className='py-5 my-10 text-4xl font-bold font-serif'>Hello, {name}</h1>
  {error && <div className="mt-5 bg-red-700 border-2 py-1 px-5 rounded-2xl text-lg flex flex-row gap-2"><img src={errorLogoIcon} alt="Error Icon" className="w-4 h-4"/>{error}</div>}
  {loading && "Loading..."}
  <img src={pictureProfile} alt="Profile Picture" className='h-40 w-40 mask-radial-at-center rounded-full pb-3'/>
  <h1 className='text-3xl font-bold font-serif underline md:pb-5'>User Stats</h1>
  <ul className='text-left flex flex-col gap-3 md:gap-10 text-xl'>
    <li><b className='text-xl'>Total:</b> {stats.total} </li>
    <li><b className='text-xl'>Completed:</b> {stats.completed} </li>
    <li><b className='text-xl'>Active:</b> {stats.active} </li>
    {stats.total > 0 && <li><b className='text-xl'>Completed Percentage:</b> {(stats.completed/stats.total).toFixed(2) * 100} %</li>}
  </ul>
  </div>
}