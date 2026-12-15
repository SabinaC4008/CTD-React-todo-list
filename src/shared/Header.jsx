import {useAuth} from '../contexts/AuthContext';
import Navigation from "../shared/Navigation";
import Logoff from '../features/Logoff';

function Header(){
  const {isAuthenticated} = useAuth();
  return (
    <>
     <h1>Todo List</h1>
     <Navigation></Navigation>
      {isAuthenticated ? (<Logoff></Logoff>) : ''}
    </>
    
  );
}

export default Header;