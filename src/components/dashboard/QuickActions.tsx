import React from 'react'
import { useDispatch } from 'react-redux'
import { setCurrentView } from '../../store/slices/appSlice'
import { Calendar, Truck, FileText, Camera, MapPin, Phone } from 'lucide-react'

const QuickActions: React.FC = () => {
  const dispatch = useDispatch()

  const actions = [
    {
      title: 'Quick Book',
      subtitle: 'New Collection',
      icon: Calendar,
      color: 'bg-primary-500',
      action: () => dispatch(setCurrentView('booking')),
    },
    {
      title: 'Track Fleet',
      subtitle: 'Live Location',
      icon: Truck,
      color: 'bg-blue-500',
      action: () => dispatch(setCurrentView('fleet')),
    },
    {
      title: 'Scan QR',
      subtitle: 'Quick Access',
      icon: Camera,
      color: 'bg-purple-500',
      action: () => {
        // Handle QR scan
      },
    },
    {
      title: 'Emergency',
      subtitle: 'Spill Response',
      icon: Phone,
      color: 'bg-red-500',
      action: () => {
        // Handle emergency call
      },
    },
  ]

  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 gap-4">
        {actions.map((action, index) => {
          const Icon = action.icon
          return (
            <button
              key={index}
              onClick={action.action}
              className="bg-white rounded-xl p-4 border border-gray-100 hover:border-gray-200 mobile-transition touch-target text-left"
            >
              <div className={`w-10 h-10 ${action.color} rounded-xl flex items-center justify-center mb-3`}>
                <Icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="font-semibold text-gray-900">{action.title}</p>
                <p className="text-sm text-gray-600">{action.subtitle}</p>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}

export default QuickActions
