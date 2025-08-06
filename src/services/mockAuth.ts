// ==========================================
// 🚨 TEMPORARY MOCK AUTHENTICATION SERVICE
// ==========================================
// 
// ⚠️  WARNING: This is a development-only mock service
// ⚠️  MUST BE REMOVED before production deployment
// ⚠️  See MOCK_AUTH_README.md for removal instructions
//
// This service simulates backend authentication for development
// and demo purposes. It provides:
// - Mock user database with 3 test users
// - Fake OTP verification (always accepts '1234')
// - Mock JWT token generation
// - Simulated network delays
// 
// ==========================================

/**
 * MOCK AUTHENTICATION SERVICE
 * ===========================
 * 
 * This file provides a temporary mock authentication system for development and demo purposes.
 * 
 * TO REMOVE WHEN IMPLEMENTING REAL BACKEND:
 * 1. Delete this entire file (src/services/mockAuth.ts)
 * 2. In src/components/auth/AuthFlow.tsx:
 *    - Remove the MockAuthService import
 *    - Uncomment the real API imports (useSendOTPMutation, useLoginWithOTPMutation)
 *    - Replace MockAuthService calls with real API calls
 *    - Remove the demo information panel
 * 3. In src/store/store.ts:
 *    - All authApi related code is already properly set up, just needs backend endpoints
 * 
 * DEMO CREDENTIALS:
 * - Generator: +1234567890 (John Doe)
 * - Collector: +0987654321 (Jane Smith)  
 * - Admin: +1122334455 (Admin User)
 * - OTP: 1234 (works for all numbers)
 */

// Mock Authentication Service
// TODO: Remove this file when implementing real backend authentication

interface User {
  id: string
  name: string
  phone: string
  email: string
  role: 'generator' | 'collector' | 'admin'
  companyName: string
  permissions: string[]
}

interface AuthResponse {
  user: User
  token: string
  refreshToken: string
}

// Mock users database
const MOCK_USERS: Record<string, User> = {
  '+1234567890': {
    id: 'user-1',
    name: 'John Doe',
    phone: '+1234567890',
    email: 'john.doe@example.com',
    role: 'generator',
    companyName: 'EcoWaste Solutions',
    permissions: ['book_pickup', 'view_history', 'upload_photos']
  },
  '+0987654321': {
    id: 'user-2',
    name: 'Jane Smith',
    phone: '+0987654321',
    email: 'jane.smith@collector.com',
    role: 'collector',
    companyName: 'GreenPickup Inc',
    permissions: ['accept_bookings', 'update_status', 'scan_qr', 'fleet_tracking']
  },
  '+1122334455': {
    id: 'admin-1',
    name: 'Admin User',
    phone: '+1122334455',
    email: 'admin@hazwaste.com',
    role: 'admin',
    companyName: 'HazWaste Connect',
    permissions: ['manage_users', 'view_analytics', 'compliance_reports', 'fleet_management']
  }
}

// Mock OTP - in development, we'll accept '1234' for any phone number
const MOCK_OTP = '1234'

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export class MockAuthService {
  private static generateToken(userId: string): string {
    // Generate a mock JWT-like token
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
    const payload = btoa(JSON.stringify({ 
      userId, 
      exp: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
      iat: Date.now() 
    }))
    const signature = btoa(`mock-signature-${userId}`)
    return `${header}.${payload}.${signature}`
  }

  static async sendOTP(phone: string): Promise<{ success: boolean; message: string }> {
    await delay(1000) // Simulate network delay

    // Normalize phone number
    const normalizedPhone = phone.startsWith('+') ? phone : `+${phone}`
    
    if (!MOCK_USERS[normalizedPhone]) {
      throw new Error('Phone number not registered. Use +1234567890, +0987654321, or +1122334455 for demo.')
    }

    console.log(`[MOCK AUTH] OTP sent to ${normalizedPhone}: ${MOCK_OTP}`)
    return {
      success: true,
      message: `OTP sent to ${phone}. Use '1234' for demo.`
    }
  }

  static async verifyOTP(phone: string, otp: string): Promise<AuthResponse> {
    await delay(800) // Simulate network delay

    // Normalize phone number
    const normalizedPhone = phone.startsWith('+') ? phone : `+${phone}`
    
    if (!MOCK_USERS[normalizedPhone]) {
      throw new Error('Phone number not registered')
    }

    if (otp !== MOCK_OTP) {
      throw new Error('Invalid OTP. Use 1234 for demo.')
    }

    const user = MOCK_USERS[normalizedPhone]
    const token = this.generateToken(user.id)
    const refreshToken = this.generateToken(`refresh-${user.id}`)

    console.log(`[MOCK AUTH] User ${user.name} logged in successfully`)

    return {
      user,
      token,
      refreshToken
    }
  }

  static async refreshToken(refreshToken: string): Promise<{ token: string; refreshToken: string }> {
    await delay(500)

    // In a real app, you'd validate the refresh token
    // For mock, we'll just generate new tokens
    const userId = 'mock-user-id'
    const newToken = this.generateToken(userId)
    const newRefreshToken = this.generateToken(`refresh-${userId}`)

    return {
      token: newToken,
      refreshToken: newRefreshToken
    }
  }

  static async validateToken(token: string): Promise<boolean> {
    await delay(200)

    // Mock token validation - just check if it looks like our format
    const parts = token.split('.')
    return parts.length === 3 && parts[2].includes('mock-signature')
  }

  // Biometric authentication mock
  static async registerBiometric(userId: string, publicKey: string): Promise<{ success: boolean }> {
    await delay(600)
    console.log(`[MOCK AUTH] Biometric registered for user ${userId}`)
    return { success: true }
  }

  static async authenticateWithBiometric(userId: string): Promise<AuthResponse> {
    await delay(800)
    
    // Find user by ID
    const user = Object.values(MOCK_USERS).find(u => u.id === userId)
    if (!user) {
      throw new Error('User not found')
    }

    const token = this.generateToken(user.id)
    const refreshToken = this.generateToken(`refresh-${user.id}`)

    console.log(`[MOCK AUTH] Biometric login successful for ${user.name}`)

    return {
      user,
      token,
      refreshToken
    }
  }
}

// Export mock users for testing/demo purposes
export const DEMO_USERS = {
  generator: '+1234567890',
  collector: '+0987654321',
  admin: '+1122334455'
}

export const DEMO_OTP = MOCK_OTP
