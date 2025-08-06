import React from 'react'
import { Menu, Bell, Wifi, WifiOff } from 'lucide-react'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'

interface MobileHeaderProps {
  title: string
  user: any
  onMenuClick: () => void
  showBack?: boolean
  onBackClick?: () => void
}

const MobileHeader: React.FC<MobileHeaderProps> = ({
  title,
  user,
  onMenuClick,
  showBack = false,
  onBackClick
}) => {
  const { isOnline, notifications } = useSelector((state: RootState) => state.app)
  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <header className="mobile-header bg-white border-b border-gray-200 px-4 flex items-center justify-between sticky top-0 z-50">
      {/* Left Section */}
      <div className="flex items-center space-x-3">
        {showBack ? (
          <button
            onClick={onBackClick}
            className="touch-target flex items-center justify-center rounded-lg hover:bg-gray-100 mobile-transition"
            aria-label="Go back"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        ) : (
          <button
            onClick={onMenuClick}
            className="touch-target flex items-center justify-center rounded-lg hover:bg-gray-100 mobile-transition"
            aria-label="Open menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        )}
        
        <div className="flex flex-col">
          <h1 className="text-lg font-semibold text-gray-900 truncate max-w-[200px]">
            {title}
          </h1>
          {user && (
            <p className="text-xs text-gray-500 truncate max-w-[200px]">
              {user.companyName}
            </p>
          )}
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center space-x-2">
        {/* Network Status */}
        <div className="flex items-center">
          {isOnline ? (
            <Wifi className="w-5 h-5 text-green-600" />
          ) : (
            <WifiOff className="w-5 h-5 text-red-600" />
          )}
        </div>

        {/* Notifications */}
        <button
          className="touch-target relative flex items-center justify-center rounded-lg hover:bg-gray-100 mobile-transition"
          aria-label={`Notifications ${unreadCount > 0 ? `(${unreadCount} unread)` : ''}`}
        >
          <Bell className="w-6 h-6" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>

        {/* User Avatar */}
        <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
          <span className="text-white text-sm font-medium">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </span>
        </div>
      </div>
    </header>
  )
}

export default MobileHeader
