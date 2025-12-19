                                                                                                        import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { editUser } from '../features/UserDetailSlice';

const Update = () => {
    const { id } = useParams();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [updateData, setUpdateData] = useState({});
    const { users, loading } = useSelector((state) => state.app);

    useEffect(() => {
        if (id) {
            const singleUser = users.filter((ele) => ele.id === id);
            setUpdateData(singleUser[0]);
        }
    }, [id, users]);

    const newData = (e) => {
        setUpdateData({ ...updateData, [e.target.name]: e.target.value });
    };

    const handleUpdate = (e) => {
        e.preventDefault();
        dispatch(editUser({ id: id, data: updateData }));
        navigate("/read");
    };

    return (
        <div>
            <h2 className='my-2'>Edit the data</h2>
            <form className='w-50 mx-auto my-5' onSubmit={handleUpdate}>
                <div className="mb-3">
                    <label className="form-label">Name</label>
                    <input type="text" name="Name" className="form-control" value={updateData && updateData.Name} onChange={newData} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" name="Email" className="form-control" value={updateData && updateData.Email} onChange={newData} />
                </div>
                <div className="mb-3">
                    <label className="form-label">Age</label>
                    <input type="text" name="Age" className="form-control" value={updateData && updateData.Age} onChange={newData} />
                </div>
                <div className="mb-3">
                    <input className="form-check-input" name="Gender" value="Male" type="radio" checked={updateData && updateData.Gender === 'Male'} onChange={newData} />
                    <label className="form-check-label"> Male </label>
                </div>
                <div className="mb-3">
                    <input className="form-check-input" name="Gender" value="Female" type="radio" checked={updateData && updateData.Gender === 'Female'} onChange={newData} />
                    <label className="form-check-label"> Female </label>
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </div>
    );
};

export default Update;
