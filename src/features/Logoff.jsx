import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router';

export default function Logon(){
  const {logout} = useAuth();
  const navigate = useNavigate(); 
  
  async function handleExit() {
    const data = await logout(); 
    if (data.success){
      navigate('/login');
    }
  }
  return (<button onClick={handleExit}>Log Out</button>);
}