import React, { useEffect, useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { RootState } from './store/store'
import { setOnlineStatus, setInstallPrompt } from './store/slices/appSlice'
import MobileLayout from './components/mobile/MobileLayout'
import AuthFlow from './components/auth/AuthFlow'
import Dashboard from './components/dashboard/Dashboard'
import BookingFlow from './components/booking/BookingFlow'
import FleetTracking from './components/fleet/FleetTracking'
import ComplianceManager from './components/compliance/ComplianceManager'
import OfflineIndicator from './components/mobile/OfflineIndicator'
import PWAInstallPrompt from './components/mobile/PWAInstallPrompt'
import LoadingScreen from './components/mobile/LoadingScreen'

function App() {
  const dispatch = useDispatch()
  const { isAuthenticated, user } = useSelector((state: RootState) => state.auth)
  const { currentView, isOnline, showInstallPrompt } = useSelector((state: RootState) => state.app)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Handle online/offline status
    const handleOnline = () => dispatch(setOnlineStatus(true))
    const handleOffline = () => dispatch(setOnlineStatus(false))
    
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)
    
    // Set initial online status
    dispatch(setOnlineStatus(navigator.onLine))

    // Handle PWA install prompt
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      dispatch(setInstallPrompt(e as any))
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)

    // Simulate app initialization
    setTimeout(() => setIsLoading(false), 2000)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    }
  }, [dispatch])

  if (isLoading) {
    return <LoadingScreen />
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50">
        <OfflineIndicator />
        <AuthFlow />
        {showInstallPrompt && <PWAInstallPrompt />}
      </div>
    )
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />
      case 'booking':
        return <BookingFlow />
      case 'fleet':
        return <FleetTracking />
      case 'compliance':
        return <ComplianceManager />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <OfflineIndicator />
      <MobileLayout>
        {renderCurrentView()}
      </MobileLayout>
      {showInstallPrompt && <PWAInstallPrompt />}
    </div>
  )
}

export default App
