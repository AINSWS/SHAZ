import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface User {
  id: string
  name: string
  phone: string
  email: string
  role: 'generator' | 'collector' | 'admin'
  companyName: string
  permissions: string[]
}

interface AuthState {
  isAuthenticated: boolean
  user: User | null
  token: string | null
  refreshToken: string | null
  biometricEnabled: boolean
  lastLoginTime: string | null
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
  token: null,
  refreshToken: null,
  biometricEnabled: false,
  lastLoginTime: null,
}

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginSuccess: (state, action: PayloadAction<{ user: User; token: string; refreshToken: string }>) => {
      state.isAuthenticated = true
      state.user = action.payload.user
      state.token = action.payload.token
      state.refreshToken = action.payload.refreshToken
      state.lastLoginTime = new Date().toISOString()
    },
    logout: (state) => {
      state.isAuthenticated = false
      state.user = null
      state.token = null
      state.refreshToken = null
      state.lastLoginTime = null
    },
    updateToken: (state, action: PayloadAction<{ token: string; refreshToken: string }>) => {
      state.token = action.payload.token
      state.refreshToken = action.payload.refreshToken
    },
    enableBiometric: (state) => {
      state.biometricEnabled = true
    },
    disableBiometric: (state) => {
      state.biometricEnabled = false
    },
  },
})

export const { loginSuccess, logout, updateToken, enableBiometric, disableBiometric } = authSlice.actions
export default authSlice.reducer
