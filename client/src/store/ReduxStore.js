import { configureStore } from '@reduxjs/toolkit'
import usersReducer from './slices/users/usersSlice.js'
import authSlice from './slices/auth/authSlice.js'

const store = configureStore({
    reducer: {
        users: usersReducer,
        auth: authSlice
    },
})

export default store