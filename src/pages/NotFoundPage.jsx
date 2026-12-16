import { Link } from 'react-router';

export default function NotFoundPage() {
  return <div className='w-full h-full pt-10 text-center text-2xl'>
      <h1 className='text-4xl font-bold font-serif'>404: Page Not Found</h1>
      To go back to login page, click here: <Link to='/' className='font-extrabold text-custom-orange bg-custom-yellow rounded-4xl px-8 py-1 border border-custom-dark-indigo'>Home</Link>
    </div>
}