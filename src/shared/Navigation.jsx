import { NavLink } from "react-router";
import { useAuth } from '../contexts/AuthContext';

export default function Navigation(){
  const {isAuthenticated} = useAuth();

  function navLinkStyle(element){
    if (element.isActive){
      return "font-extrabold text-custom-yellow bg-custom-orange rounded-4xl px-8 py-1";
    } else {
      return "no-underline";
    }
  }

  return (
  <div className="flex justify-center pt-1 py-3 sm:pt-3 sm:py-5">
    <nav>
      <ul className= "flex flex-col items-center justify-center gap-4 list-none sm:flex-row sm:gap-15">
        <li><NavLink to="/about" className={(isActive) => navLinkStyle(isActive)}>About</NavLink></li>
        {isAuthenticated ? 
        ( <>
            <li><NavLink to="/todos" className={(isActive) => navLinkStyle(isActive)}>Todos</NavLink></li>
            <li><NavLink to="/profile" className={(isActive) => navLinkStyle(isActive)}>Profile</NavLink></li>
          </>
        ) : (<li><NavLink to="/login" className={(isActive) => navLinkStyle(isActive)}>Account</NavLink></li>)}
      </ul>
    </nav>
  </div>);
}