import { createSlice } from '@reduxjs/toolkit'
import toast from 'react-hot-toast'

const initialState = {
  user: null,
  isAuthenticated: false,
  loading: false,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginStart: (state) => {
      state.loading = true
    },
    loginSuccess: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = true
      state.loading = false
      localStorage.setItem('user', JSON.stringify(action.payload))
      toast.success('Login successful!')
    },
    loginFailure: (state, action) => {
      state.loading = false
      toast.error(action.payload)
    },
    logout: (state) => {
      state.user = null
      state.isAuthenticated = false
      localStorage.removeItem('user')
      toast.success('Logged out successfully')
    },
    registerSuccess: (state, action) => {
      state.user = action.payload
      state.isAuthenticated = true
      localStorage.setItem('user', JSON.stringify(action.payload))
      toast.success('Registration successful!')
    },
  },
})

export const { loginStart, loginSuccess, loginFailure, logout, registerSuccess } = authSlice.actions
export default authSlice.reducer