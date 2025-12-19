import React from 'react'
import { useSelector } from 'react-redux'
import "./CustomModal.css";

const CustomModal = ({ id, setShowPopUp }) => {
    
    const allusers = useSelector((state) => state.app.users);
    
    // Safety check: ensure allusers is an array
    if (!Array.isArray(allusers)) {
        return null;
    }

    const singleUser = allusers.find((user) => user.id === id);

    return (
        <div className='modalBackground'>
            <div className="modalController">
                <div className="flex justify-end">
                    <button onClick={() => setShowPopUp(false)} className="text-gray-500 hover:text-gray-700">
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
                
                {singleUser ? (
                    <div className="text-center p-4">
                        <h2 className="text-2xl font-bold mb-4 text-indigo-600">{singleUser.Name}</h2>
                        <div className="text-left space-y-3">
                            <p className="border-b pb-2"><span className="font-semibold text-gray-700">Email:</span> {singleUser.Email}</p>
                            <p className="border-b pb-2"><span className="font-semibold text-gray-700">Age:</span> {singleUser.Age}</p>
                            <p className="border-b pb-2"><span className="font-semibold text-gray-700">Gender:</span> {singleUser.Gender}</p>
                        </div>
                    </div>
                ) : (
                    <div className="text-center p-4">
                        <p className="text-red-500">User details not found.</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CustomModal