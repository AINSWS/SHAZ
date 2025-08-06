import React from 'react'
import { Home, Calendar, Truck, FileText, Plus } from 'lucide-react'
import { useSelector } from 'react-redux'
import { RootState } from '../../store/store'

interface MobileBottomNavigationProps {
  currentView: 'dashboard' | 'booking' | 'fleet' | 'compliance'
  onViewChange: (view: 'dashboard' | 'booking' | 'fleet' | 'compliance') => void
}

const MobileBottomNavigation: React.FC<MobileBottomNavigationProps> = ({
  currentView,
  onViewChange
}) => {
  const { user } = useSelector((state: RootState) => state.auth)
  
  const navItems = [
    {
      id: 'dashboard' as const,
      label: 'Home',
      icon: Home,
      badge: null,
    },
    {
      id: 'booking' as const,
      label: 'Book',
      icon: Calendar,
      badge: null,
    },
    {
      id: 'fleet' as const,
      label: 'Track',
      icon: Truck,
      badge: null,
    },
    {
      id: 'compliance' as const,
      label: 'Docs',
      icon: FileText,
      badge: null,
    },
  ]

  return (
    <nav className="bg-white border-t border-gray-200 px-2 py-1 sticky bottom-0 z-50">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = currentView === item.id
          
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`
                flex flex-col items-center justify-center py-2 px-3 rounded-lg mobile-transition
                touch-target min-w-[60px] relative
                ${isActive 
                  ? 'text-primary-600 bg-primary-50' 
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                }
              `}
              aria-label={item.label}
            >
              <Icon className={`w-6 h-6 ${isActive ? 'fill-current' : ''}`} />
              <span className={`text-xs mt-1 font-medium ${isActive ? 'text-primary-600' : 'text-gray-600'}`}>
                {item.label}
              </span>
              
              {item.badge && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {item.badge}
                </span>
              )}
            </button>
          )
        })}
      </div>
      
      {/* Quick Action Button */}
      <button
        onClick={() => onViewChange('booking')}
        className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-primary-600 hover:bg-primary-700 text-white rounded-full w-12 h-12 flex items-center justify-center shadow-lg mobile-transition"
        aria-label="Quick booking"
      >
        <Plus className="w-6 h-6" />
      </button>
    </nav>
  )
}

export default MobileBottomNavigation
