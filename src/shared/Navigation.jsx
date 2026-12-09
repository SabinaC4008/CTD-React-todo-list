import { NavLink } from "react-router";
import { useAuth } from '../contexts/AuthContext';

export default function Navigation(){
  const {isAuthenticated} = useAuth();

  function navLinkStyle(element){
    if (element.isActive){
      return {fontWeight: "bold", color: "#a17205"};
    } else {
      return {textDecoration: "none"}
    }
  }


  const con = () => {
    console.log(isAuthenticated)
    if(isAuthenticated){
      return <>
        <li><NavLink to="/todos" style={(isActive) => navLinkStyle(isActive)}>Todos</NavLink></li>
        <li><NavLink to="/profile" style={(isActive) => navLinkStyle(isActive)}>Profile</NavLink></li>
      </>
    } else {
      return <>
        <li><NavLink to="/login" style={(isActive) => navLinkStyle(isActive)}>Login</NavLink></li>
      </>
    }
  }

  return (
  <>
    <nav>
      <ul style={{listStyle: 'none', display: 'flex', gap: '1rem', padding: 0}}>
        <li><NavLink to="/about" style={(isActive) => navLinkStyle(isActive)}>About</NavLink></li>
        {isAuthenticated ? 
        ( <>
            <li><NavLink to="/todos" style={(isActive) => navLinkStyle(isActive)}>Todos</NavLink></li>
            <li><NavLink to="/profile" style={(isActive) => navLinkStyle(isActive)}>Profile</NavLink></li>
          </>
        ) : (<li><NavLink to="/login" style={(isActive) => navLinkStyle(isActive)}>Login</NavLink></li>)}
      </ul>
    </nav>
  </>);
}