# Mock Authentication Setup

This document describes the temporary mock authentication system implemented for development purposes.

## 🚨 IMPORTANT: Remove Before Production

This mock authentication system should be completely removed when implementing the real backend authentication.

## Files to Remove/Update When Implementing Real Backend

### Files to DELETE:
- `src/services/mockAuth.ts` - Complete mock authentication service

### Files to UPDATE:

#### `src/components/auth/AuthFlow.tsx`
- Remove import: `import { MockAuthService, DEMO_USERS, DEMO_OTP } from '../../services/mockAuth'`
- Remove demo info panel (lines with "Demo Mode" section)
- Replace `MockAuthService.sendOTP()` with real API call
- Replace `MockAuthService.verifyOTP()` with real API call  
- Replace `MockAuthService.authenticateWithBiometric()` with real WebAuthn implementation
- Restore imports: `import { useSendOTPMutation, useLoginWithOTPMutation } from '../../store/api/authApi'`

#### `src/store/store.ts`
- Uncomment: `import { authApi } from './api/authApi'`
- Uncomment: `[authApi.reducerPath]: authApi.reducer,` in rootReducer
- Uncomment: `authApi.middleware,` in middleware array

## Demo Credentials

### Available Test Users:
- **Generator**: +1234567890 (John Doe - EcoWaste Solutions)
- **Collector**: +0987654321 (Jane Smith - GreenPickup Inc)  
- **Admin**: +1122334455 (Admin User - HazWaste Connect)

### Demo OTP:
- Use `1234` for any phone number above

## How It Works

1. **Phone Number Validation**: Checks if phone number exists in mock database
2. **OTP Generation**: Always returns success, instructs user to use '1234'
3. **OTP Verification**: Accepts '1234' for any valid phone number
4. **User Login**: Returns appropriate user object based on phone number
5. **Token Generation**: Creates mock JWT-like tokens for session management
6. **Biometric Auth**: Simulates successful biometric login for generator user

## Console Logging

The mock service logs all authentication actions to the browser console for debugging:
- `[MOCK AUTH] OTP sent to {phone}: 1234`
- `[MOCK AUTH] User {name} logged in successfully`
- `[MOCK AUTH] Biometric login successful for {name}`

## User Roles & Permissions

### Generator (+1234567890)
- Permissions: book_pickup, view_history, upload_photos
- Can create waste pickup requests
- Can view booking history
- Can upload waste photos

### Collector (+0987654321)  
- Permissions: accept_bookings, update_status, scan_qr, fleet_tracking
- Can accept and manage pickup requests
- Can update pickup status
- Can scan QR codes
- Can track fleet vehicles

### Admin (+1122334455)
- Permissions: manage_users, view_analytics, compliance_reports, fleet_management
- Full system access
- Can manage all users
- Can view system analytics
- Can generate compliance reports

## Migration Checklist

When implementing real backend authentication:

- [ ] Remove `src/services/mockAuth.ts`
- [ ] Update `AuthFlow.tsx` to use real API endpoints
- [ ] Restore RTK Query hooks in AuthFlow
- [ ] Uncomment authApi in store configuration
- [ ] Remove demo info panel from AuthFlow
- [ ] Update API endpoints in `src/store/api/authApi.ts`
- [ ] Implement real WebAuthn for biometric authentication
- [ ] Update environment variables for API base URL
- [ ] Remove console.log statements related to mock auth
- [ ] Update documentation
