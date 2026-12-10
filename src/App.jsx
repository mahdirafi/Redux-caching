import { Link, Outlet } from 'react-router'
import './App.css'
 

function App() {
  
  
  return (
    <>
    <nav>
      <ul className='flex items-center justify-center gap-4 '>
        <li> <Link to={'/'}>Home</Link></li>
        <li> <Link to={'/users'}>Users</Link></li>
        <li> <Link to={'/add-user'}>Add User</Link></li>
        <li> <Link to={'/edit-user'}>Edit User</Link></li>
      </ul>
    </nav>
    <main>
      <Outlet/>
    </main>
    </>
  )
}

export default App
