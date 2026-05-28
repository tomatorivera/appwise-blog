import Navbar from '../components/navbar/Navbar'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
    <div className="bg-violet-100 min-h-screen">
      <div className="max-w-7xl mx-auto px-3">
        <Navbar />
        <Outlet />
      </div>
    </div>
  )
}

export default MainLayout
