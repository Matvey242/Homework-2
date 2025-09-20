import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const register = createAsyncThunk('auth/register', async ({ username, email, age }) => {
    const res = axios.post('http://localhost:3000/auth/register', { username, email, age })
    return res.data
})

const usersSlice = createSlice({
    name: 'user',
    initialState: {
        user: null,
        status: 'idle'
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(register.fulfilled, (state, action) => {
                state.user = action.payload
                state.status = 'succeeded'
                state.error = null
            })
            .addCase(register.rejected, (state, action) => {
                state.error = action.error.message
                state.status = 'failed'
                state.user = null
            })
            .addCase(register.pending, state => {
                state.status = 'loading'
            })
    },
})

export default usersSlice.reducer