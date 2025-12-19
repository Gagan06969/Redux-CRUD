
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { showUser, deleteUser } from '../features/UserDetailSlice';
import CustomModal from './CustomModal';
import { Link } from 'react-router-dom';

const Read = () => {
    const dispatch = useDispatch();
    const { users, loading, error } = useSelector((state) => state.app);
    const [showPopUp, setShowPopUp] = useState(false);
    const [id, setId] = useState();
    useEffect(() => {
        dispatch(showUser());
    }, [dispatch]);

    if (loading) {
        return (
            <div className='flex justify-center items-center h-screen bg-gray-50'>
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className='flex justify-center items-center h-screen bg-gray-50'>
                <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded shadow-md" role="alert">
                    <p className="font-bold text-red-700">Error</p>
                    <p className="text-red-600">{error}</p>
                </div>
            </div>
        );
    }

    return (
        <>
            {showPopUp && <CustomModal setShowPopUp={setShowPopUp} id={id} />}

        <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
            <h2 className='text-3xl font-bold text-gray-900 mb-8 text-center'>All Users</h2>
            {users && users.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {users.map((user) => (
                        <div key={user.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 p-6">
                            <div className="flex items-center justify-between mb-4">
                                <h5 className="text-xl font-bold text-indigo-600 truncate">{user.Name}</h5>
                                <span className="px-2 py-1 text-xs font-semibold text-indigo-800 bg-indigo-100 rounded-full">
                                    ID: {user.id}
                                </span>
                            </div>
                            <div className="space-y-2">
                                <p className="text-gray-600 flex items-center">
                                    <span className="font-medium mr-2">Email:</span> {user.Email}
                                </p>
                                <p className="text-gray-600 flex items-center">
                                    <span className="font-medium mr-2">Age:</span> {user.Age} years old
                                </p>
                                <p className="text-gray-600 flex items-center">
                                    <span className="font-medium mr-2">Gender:</span> 
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.Gender === 'Male' ? 'bg-blue-100 text-blue-800' : user.Gender === 'Female' ? 'bg-pink-100 text-pink-800' : 'bg-gray-100 text-gray-800'}`}>
                                        {user.Gender}
                                    </span>
                                </p>
                            </div>
                            <div className="mt-6 flex justify-end space-x-3">
                                <button className="text-indigo-600 hover:text-indigo-900 font-medium text-sm transition-colors" onClick={() => { setId(user.id); setShowPopUp(true); }}>View Details</button>
                                <Link to={`/edit/${user.id}`} className="text-green-600 hover:text-green-900 font-medium text-sm transition-colors">Edit Details</Link>
                                <button onClick={() => dispatch(deleteUser(user.id))} className="text-red-600 hover:text-red-900 font-medium text-sm transition-colors">Delete Details</button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-12">
                    <h3 className="text-xl font-medium text-gray-500">No users found</h3>
                </div>
            )}
        </div>
        </>
    );
};

export default Read;
