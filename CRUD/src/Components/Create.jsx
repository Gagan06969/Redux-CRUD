import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { createUser } from '../features/UserDetailSlice'
import { useNavigate } from 'react-router-dom'
const Create = () => {


    const [users, setUsers] = useState({}) 

    const navigate = useNavigate();

    const dispatch = useDispatch()

    const getUserData = (e) => {
        
        setUsers({...users, [e.target.name]: e.target.value})
        
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        dispatch(createUser(users))
        navigate('/read')
    }
    




  return (

    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-xl shadow-lg">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Create New User</h2>
        </div>
        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="rounded-md shadow-sm -space-y-px">
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
              <input 
                type="text" 
                name="Name" 
                className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" 
                placeholder='Enter Name' 
                onChange={getUserData}
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input 
                type="email" 
                name="Email" 
                className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" 
                placeholder='Enter Email' 
                onChange={getUserData}
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Age</label>
              <input 
                type="number" 
                name="Age" 
                className="appearance-none rounded-lg relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm" 
                placeholder='Age' 
                onChange={getUserData}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="flex items-center">
              <input 
                className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300" 
                type="radio" 
                name="Gender" 
                id="inlineRadio1" 
                value="Male" 
                onChange={getUserData} 
              />
              <label className="ml-2 block text-sm text-gray-900" htmlFor="inlineRadio1">Male</label>
            </div>
            <div className="flex items-center">
              <input 
                className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300" 
                type="radio" 
                name="Gender" 
                id="inlineRadio2" 
                value="Female" 
                onChange={getUserData} 
              />
              <label className="ml-2 block text-sm text-gray-900" htmlFor="inlineRadio2">Female</label>
            </div>
            <div className="flex items-center">
              <input 
                className="focus:ring-indigo-500 h-4 w-4 text-indigo-600 border-gray-300" 
                type="radio" 
                name="Gender" 
                id="inlineRadio3" 
                value="Other" 
                onChange={getUserData} 
              />
              <label className="ml-2 block text-sm text-gray-900" htmlFor="inlineRadio3">Other</label>
            </div>
          </div>

          <div>
            <button 
              type="submit" 
              className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors duration-200"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  )


}

export default Create
