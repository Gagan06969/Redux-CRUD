import React from 'react'
import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux';

const Navbar = () => {


  const allusers = useSelector((state) => state.app.users);

  
  return (
    <nav className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex-shrink-0 flex items-center text-xl font-bold text-indigo-600">
              Redux CRUD
            </Link>
            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
              <Link to="/" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                Create Post
              </Link>
              <Link to="/read" className="border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700 inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium">
                All Post ({allusers ? allusers.length : 0})
              </Link>
            </div>
          </div>
          <div className="flex items-center">
            <form className="relative">
              <input
                className="bg-gray-100 border-none text-sm rounded-lg block w-64 pl-4 p-2.5 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-shadow"
                type="search"
                placeholder="Search users..."
                aria-label="Search"
              />
            </form>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
