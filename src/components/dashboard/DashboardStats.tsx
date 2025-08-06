import React from 'react'
import { TrendingUp, Package, CheckCircle, Clock } from 'lucide-react'

interface DashboardStatsProps {
  historyData: any
  loading: boolean
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ historyData, loading }) => {
  const stats = [
    {
      title: 'Total Bookings',
      value: historyData?.totalBookings || 0,
      change: '+12%',
      changeType: 'positive' as const,
      icon: Package,
      color: 'bg-blue-500',
    },
    {
      title: 'Completed',
      value: historyData?.completedBookings || 0,
      change: '+8%',
      changeType: 'positive' as const,
      icon: CheckCircle,
      color: 'bg-green-500',
    },
    {
      title: 'Waste Collected',
      value: `${historyData?.totalWasteCollected || 0}kg`,
      change: '+15%',
      changeType: 'positive' as const,
      icon: TrendingUp,
      color: 'bg-primary-500',
    },
    {
      title: 'Pending',
      value: (historyData?.totalBookings || 0) - (historyData?.completedBookings || 0),
      change: '-5%',
      changeType: 'negative' as const,
      icon: Clock,
      color: 'bg-orange-500',
    },
  ]

  if (loading) {
    return (
      <div className="grid grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white rounded-xl p-4 skeleton h-24"></div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-2 gap-4">
      {stats.map((stat, index) => {
        const Icon = stat.icon
        return (
          <div key={index} className="bg-white rounded-xl p-4 border border-gray-100">
            <div className="flex items-center justify-between mb-2">
              <div className={`w-8 h-8 ${stat.color} rounded-lg flex items-center justify-center`}>
                <Icon className="w-4 h-4 text-white" />
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                stat.changeType === 'positive' 
                  ? 'text-green-700 bg-green-100' 
                  : 'text-red-700 bg-red-100'
              }`}>
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.title}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default DashboardStats
