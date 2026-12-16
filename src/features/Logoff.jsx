import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router';
import LogoffLogo from '../assets/logout.svg'
import DOMPurify from 'dompurify';


export default function Logoff(){
  const {logout} = useAuth();
  const navigate = useNavigate(); 
  const LogoOffIcon = DOMPurify.sanitize(LogoffLogo);
  
  async function handleExit() {
    const data = await logout(); 
    if (data.success){
      navigate('/login');
    }
  }
  return (<button 
    onClick={handleExit} 
    className='flex items-center justify-center text-center border-2 bg-red-800 rounded-3xl px-8 py-1 hover:bg-custom-yellow'>
      <img src={LogoOffIcon} alt="Log Off Logo" className='h-9 w-9 pl-2'/>
      Log Out
      </button>
    );
}