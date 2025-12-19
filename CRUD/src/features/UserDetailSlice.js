import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";


//create action

export const createUser = createAsyncThunk("createUser", async (data, { rejectWithValue }) => {
    try {
        const response = await fetch("https://6943d5b77dd335f4c35e4e4f.mockapi.io/crud", {
            method: 'POST',
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error('Server Error');
        }

        const res = await response.json();
        return res;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

//read action
export const showUser = createAsyncThunk("showUser", async (_, { rejectWithValue }) => {
    try {
        const response = await fetch("https://6943d5b77dd335f4c35e4e4f.mockapi.io/crud");

        if (!response.ok) {
            throw new Error('Server Error');
        }

        const res = await response.json();
        return res;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

//delete action
export const deleteUser = createAsyncThunk("deleteUser", async (id, { rejectWithValue }) => {
    try {
        const response = await fetch(`https://6943d5b77dd335f4c35e4e4f.mockapi.io/crud/${id}`, {
            method: 'DELETE',
        });

        if (!response.ok) {
            throw new Error('Server Error');
        }

        // Return the id of the deleted user so we can filter it out in the reducer
        return id;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

//edit action
export const editUser = createAsyncThunk("editUser", async ({id, data}, { rejectWithValue }) => {
    try {
        const response = await fetch(`https://6943d5b77dd335f4c35e4e4f.mockapi.io/crud/${id}`, {
            method: 'PUT',
            headers: {
                'Content-type': 'application/json; charset=UTF-8',
            },
            body: JSON.stringify(data),
        });

        if (!response.ok) {
            throw new Error('Server Error');
        }

        const res = await response.json();
        return res;
    } catch (error) {
        return rejectWithValue(error.message);
    }
});

export const UserDetail = createSlice({
    name:"UserDetail",
    initialState:{
        users:[],
        loading:false,
        error:null
    },
    extraReducers: (builder) => {
        builder
            .addCase(createUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(createUser.fulfilled, (state, action) => {
                state.loading = false;
                state.users.push(action.payload);
            })
            .addCase(createUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(showUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(showUser.fulfilled, (state, action) => {
                state.loading = false;
                state.users = action.payload;
            })
            .addCase(showUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload; // Corrected to use error in state
            })
            .addCase(deleteUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(deleteUser.fulfilled, (state, action) => {
                state.loading = false;
                const { id } = action.meta.arg;
                if(id){
                    state.users = state.users.filter((user) => user.id !== id);
                }
            })
            .addCase(deleteUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            .addCase(editUser.pending, (state) => {
                state.loading = true;
            })
            .addCase(editUser.fulfilled, (state, action) => {
                state.loading = false;
                state.users = state.users.map((user) =>
                    user.id === action.payload.id ? action.payload : user
                );
            })
            .addCase(editUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    }

    
        
  
})

export default UserDetail.reducer