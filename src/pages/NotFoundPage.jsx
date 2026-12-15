import { Link } from 'react-router';

export default function NotFoundPage() {
  return <>
  <div><h1>404: Page Not Found</h1></div>
  To go back to login page, click here: <Link to='/'>Home</Link>
  </>
}