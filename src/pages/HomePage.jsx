import { useEffect } from 'react';
import { useNavigate} from 'react-router';
import { useAuth } from '../contexts/AuthContext';

export default function HomePage() {
  const {isAuthenticated} = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    isAuthenticated ?  navigate('/todos', {replace: true}) : navigate('/login', {replace: true})
  }, [isAuthenticated, navigate])
  return <div>
    Redirecting...
  </div>
}