import React from 'react'
import { Link } from 'react-router-dom'
import { useUser } from '../hooks/useUser'

const Navbar = () => {

  const {user, logout} = useUser();
  return (
    <header className='w-full bg-gray-800 text-white p-4 flex items-center justify-between'>

      <h1 className='text-lg font-medium'>Logo</h1>

      <nav className='space-x-6'>

        {user ? 
        <>
        <Link to={'/'}>Home</Link>
        <Link to={'/dashboard'}>Dashboard</Link>
        <span>{user.username}</span>
        <button onClick={logout}>logout</button>
        </>
      :
      
      <>
      <Link to={'/register'}>Register</Link>
        <Link to={'/login'}>Login</Link>
        
      </>
      }
      
        
      </nav>
    </header>
  )
}

export default Navbar