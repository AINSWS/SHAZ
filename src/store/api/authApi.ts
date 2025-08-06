import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { RootState } from '../store'

interface LoginRequest {
  phone: string
  otp: string
}

interface AuthResponse {
  user: {
    id: string
    name: string
    phone: string
    email: string
    role: 'generator' | 'collector' | 'admin'
    companyName: string
    permissions: string[]
  }
  token: string
  refreshToken: string
}

interface BiometricRegisterRequest {
  publicKey: string
  deviceInfo: {
    userAgent: string
    platform: string
  }
}

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api/auth',
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token
      if (token) {
        headers.set('authorization', `Bearer ${token}`)
      }
      
      // Add network quality header for mobile optimization
      const connection = (navigator as any).connection
      if (connection) {
        headers.set('x-network-quality', connection.effectiveType)
      }
      
      return headers
    },
  }),
  tagTypes: ['User', 'Profile'],
  endpoints: (builder) => ({
    // Send OTP to phone number
    sendOTP: builder.mutation<{ success: boolean; message: string }, { phone: string }>({
      query: (data) => ({
        url: 'send-otp',
        method: 'POST',
        body: data,
      }),
    }),
    
    // Login with phone and OTP
    loginWithOTP: builder.mutation<AuthResponse, LoginRequest>({
      query: (credentials) => ({
        url: 'login/otp',
        method: 'POST',
        body: credentials,
      }),
      invalidatesTags: ['User'],
    }),
    
    // Register biometric authentication
    registerBiometric: builder.mutation<{ success: boolean }, BiometricRegisterRequest>({
      query: (data) => ({
        url: 'biometric/register',
        method: 'POST',
        body: data,
      }),
    }),
    
    // Login with biometric
    loginWithBiometric: builder.mutation<AuthResponse, { signature: string; challenge: string }>({
      query: (data) => ({
        url: 'login/biometric',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['User'],
    }),
    
    // Refresh authentication token
    refreshToken: builder.mutation<{ token: string; refreshToken: string }, void>({
      query: () => ({
        url: 'refresh',
        method: 'POST',
      }),
    }),
    
    // Get user profile
    getProfile: builder.query<AuthResponse['user'], void>({
      query: () => 'profile',
      providesTags: ['Profile'],
    }),
    
    // Update user profile
    updateProfile: builder.mutation<AuthResponse['user'], Partial<AuthResponse['user']>>({
      query: (data) => ({
        url: 'profile',
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: ['Profile'],
    }),
    
    // Logout
    logout: builder.mutation<{ success: boolean }, void>({
      query: () => ({
        url: 'logout',
        method: 'POST',
      }),
      invalidatesTags: ['User', 'Profile'],
    }),
  }),
})

export const {
  useSendOTPMutation,
  useLoginWithOTPMutation,
  useRegisterBiometricMutation,
  useLoginWithBiometricMutation,
  useRefreshTokenMutation,
  useGetProfileQuery,
  useUpdateProfileMutation,
  useLogoutMutation,
} = authApi
