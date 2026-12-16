import {useAuth} from '../contexts/AuthContext';
import Navigation from "../shared/Navigation";
import Logoff from '../features/Logoff';
import DOMPurify from 'dompurify';
import appLogo from '../assets/success-svgrepo-com.svg'

function Header(){
  const {isAuthenticated} = useAuth();
  const appIcon = DOMPurify.sanitize(appLogo);
  return (
    <div className='bg-custom-teal justify-center border-b-2 border-b-custom-yellow pb-10'>
     <div className='flex items-center justify-center py-5 flex-col sm:flex-row'>
      <img src={appIcon} alt="App Logo" className='h-20 w-20'/>
      <h1 className='text-center font-serif font-extrabold text-6xl sm:text-8xl'>Todo List</h1>
     </div>
     <div className='flex flex-col items-center justify-center gap-1 text-3xl lg:flex-row sm:gap-10 sm:text-4xl lg:gap-15'>
        <Navigation></Navigation>
        {isAuthenticated ? (<Logoff></Logoff>) : ''}
     </div>
    </div>
    
  );
}

export default Header; 