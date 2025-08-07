import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
// TODO: Uncomment when implementing real backend
// import { useSendOTPMutation, useLoginWithOTPMutation } from '../../store/api/authApi'
import { loginSuccess } from '../../store/slices/authSlice'
import { addNotification } from '../../store/slices/appSlice'
import { Phone, Shield, Eye, EyeOff } from 'lucide-react'
// TODO: Remove mock auth when implementing real backend
import { MockAuthService, DEMO_USERS, DEMO_OTP } from '../../services/mockAuth'

const AuthFlow: React.FC = () => {
  const dispatch = useDispatch()
  // TODO: Uncomment when implementing real backend
  // const [sendOTP] = useSendOTPMutation()
  // const [loginWithOTP] = useLoginWithOTPMutation()
  
  const [step, setStep] = useState<'phone' | 'otp'>('phone')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [loading, setLoading] = useState(false)
  const [showBiometric, setShowBiometric] = useState(false)

  const handleSendOTP = async () => {
    if (!phone || phone.length < 10) {
      dispatch(addNotification({
        type: 'error',
        title: 'Invalid Phone',
        message: 'Please enter a valid 10-digit phone number'
      }))
      return
    }

    setLoading(true)
    try {
      // TODO: Replace MockAuthService with real API call when implementing backend
      // await sendOTP({ phone }).unwrap()
      const result = await MockAuthService.sendOTP(phone)
      setStep('otp')
      dispatch(addNotification({
        type: 'success',
        title: 'OTP Sent',
        message: result.message
      }))
    } catch (error: any) {
      dispatch(addNotification({
        type: 'error',
        title: 'Failed to Send OTP',
        message: error.message || 'Please try again'
        // TODO: Change back to error.data?.message when implementing real backend
      }))
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOTP = async () => {
    if (!otp || otp.length < 4) {
      dispatch(addNotification({
        type: 'error',
        title: 'Invalid OTP',
        message: 'Please enter the complete verification code'
      }))
      return
    }

    setLoading(true)
    try {
      // TODO: Replace MockAuthService with real API call when implementing backend
      // const response = await loginWithOTP({ phone, otp }).unwrap()
      const response = await MockAuthService.verifyOTP(phone, otp)
      dispatch(loginSuccess(response))
      dispatch(addNotification({
        type: 'success',
        title: 'Welcome!',
        message: 'Successfully logged in to HazWaste Connect'
      }))
    } catch (error: any) {
      dispatch(addNotification({
        type: 'error',
        title: 'Login Failed',
        message: error.message || 'Invalid OTP. Please try again'
        // TODO: Change back to error.data?.message when implementing real backend
      }))
    } finally {
      setLoading(false)
    }
  }

  const handleBiometricLogin = async () => {
    if (!('credentials' in navigator)) {
      dispatch(addNotification({
        type: 'error',
        title: 'Not Supported',
        message: 'Biometric authentication is not supported on this device'
      }))
      return
    }

    try {
      // TODO: Replace with real WebAuthn implementation
      // For demo, simulate biometric login with generator user
      const response = await MockAuthService.authenticateWithBiometric('user-1')
      dispatch(loginSuccess(response))
      dispatch(addNotification({
        type: 'success',
        title: 'Biometric Login Successful',
        message: `Welcome back, ${response.user.name}!`
      }))
    } catch (error) {
      dispatch(addNotification({
        type: 'error',
        title: 'Biometric Failed',
        message: 'Please use OTP login instead'
      }))
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 via-secondary-500 to-primary-600 flex flex-col">
      {/* Header */}
      <div className="text-center pt-16 pb-8 px-4 sm:px-6 lg:px-8">
        <div className="w-20 h-20 bg-white rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-xl">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-secondary-500 rounded-xl flex items-center justify-center">
            <Shield className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-white mb-2 drop-shadow-md">HazWaste Connect</h1>
        <p className="text-green-100 font-medium px-4">India's Premier Ethical Waste Management Platform</p>
      </div>

      {/* Auth Form */}
      <div className="flex-1 bg-white rounded-t-3xl px-4 sm:px-6 lg:px-8 py-8 mx-2 sm:mx-4 lg:mx-auto lg:max-w-md">
        {step === 'phone' ? (
          <div className="space-y-6">
            <div className="text-center px-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Welcome Back</h2>
              <p className="text-gray-600">Enter your phone number to continue</p>
            </div>

            {/* Demo Information Panel - TODO: Remove when implementing real backend */}
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-4 mb-4 shadow-md">
              <h3 className="text-sm font-bold text-green-800 mb-2 flex items-center">
                <span className="mr-2">🌱</span>Demo Mode - Eco-Friendly Testing
              </h3>
              <div className="text-xs text-green-700 space-y-1">
                <p><strong>Test Accounts:</strong></p>
                <div className="grid grid-cols-1 gap-1">
                  <p className="flex items-center"><span className="mr-2">🏭</span>Generator: <span className="font-mono bg-green-100 px-1 rounded ml-1">{DEMO_USERS.generator}</span></p>
                  <p className="flex items-center"><span className="mr-2">🚛</span>Collector: <span className="font-mono bg-green-100 px-1 rounded ml-1">{DEMO_USERS.collector}</span></p>
                  <p className="flex items-center"><span className="mr-2">👤</span>Admin: <span className="font-mono bg-green-100 px-1 rounded ml-1">{DEMO_USERS.admin}</span></p>
                </div>
                <p className="pt-2 flex items-center"><strong>Demo OTP:</strong> <span className="bg-green-200 px-3 py-1 rounded-lg font-mono font-bold text-green-800 ml-2">{DEMO_OTP}</span></p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <Phone className="h-5 w-5 text-gray-400" />
                  </div>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    placeholder="Enter 10-digit mobile number"
                    className="block w-full pl-10 pr-3 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-lg transition-all duration-200 shadow-sm"
                    maxLength={10}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  We'll send you a verification code via SMS
                </p>
              </div>

              <button
                onClick={handleSendOTP}
                disabled={loading || phone.length < 10}
                className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:hover:scale-100 touch-target shadow-lg"
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Sending OTP...</span>
                  </div>
                ) : (
                  'Send OTP'
                )}
              </button>

              {/* Biometric Option */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">or</span>
                </div>
              </div>

              <button
                onClick={handleBiometricLogin}
                className="w-full border-2 border-gray-300 hover:border-primary-300 hover:bg-gray-50 text-gray-700 font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] touch-target flex items-center justify-center space-x-2"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 1L3 5v6c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V5l-10-4z"/>
                </svg>
                <span>Use Biometric Login</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center px-2">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Verify OTP</h2>
              <p className="text-gray-600">
                Enter the 6-digit code sent to <br />
                <span className="font-semibold">+91 {phone}</span>
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Verification Code
                </label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter 6-digit OTP"
                  className="block w-full px-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 text-lg text-center tracking-widest transition-all duration-200 shadow-sm"
                  maxLength={6}
                />
              </div>

              <button
                onClick={handleVerifyOTP}
                disabled={loading || otp.length < 4}
                className="w-full bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 transform hover:scale-[1.02] disabled:hover:scale-100 touch-target shadow-lg"
              >
                {loading ? (
                  <div className="flex items-center justify-center space-x-2">
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    <span>Verifying...</span>
                  </div>
                ) : (
                  'Verify & Login'
                )}
              </button>

              <div className="flex items-center justify-between text-sm">
                <button
                  onClick={() => setStep('phone')}
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Change Number
                </button>
                <button
                  onClick={handleSendOTP}
                  disabled={loading}
                  className="text-primary-600 hover:text-primary-700 font-medium"
                >
                  Resend OTP
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 pt-6 border-t border-gray-200 text-center px-4">
          <p className="text-xs text-gray-500 leading-relaxed">
            By continuing, you agree to our{' '}
            <a href="#" className="text-primary-600 hover:underline">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="text-primary-600 hover:underline">Privacy Policy</a>
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Secure • CPCB Compliant • Made in India 🇮🇳
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthFlow
