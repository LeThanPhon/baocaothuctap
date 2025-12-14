'use client'

import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'

interface StatCardProps {
  icon: LucideIcon
  label: string
  value: string | number
  trend?: {
    value: number
    isPositive: boolean
  }
  color?: 'cyan' | 'navy' | 'technical' | 'green' | 'red' | 'purple'
  delay?: number
}

export default function StatCard({ 
  icon: Icon, 
  label, 
  value, 
  trend, 
  color = 'cyan',
  delay = 0 
}: StatCardProps) {
  const colorClasses = {
    cyan: 'from-cyan/20 to-cyan-dark/20 text-cyan border-cyan/30',
    navy: 'from-navy/20 to-navy-dark/20 text-navy border-navy/30',
    technical: 'from-technical/20 to-technical-dark/20 text-technical border-technical/30',
    green: 'from-green-500/20 to-emerald-600/20 text-green-600 border-green-500/30',
    red: 'from-red-500/20 to-red-600/20 text-red-600 border-red-500/30',
    purple: 'from-purple-500/20 to-indigo-600/20 text-purple-600 border-purple-500/30',
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`relative overflow-hidden rounded-xl border bg-gradient-to-br ${colorClasses[color]} p-6 hover:shadow-lg transition-shadow duration-300`}
    >
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
        <div className="absolute inset-0 grid-pattern"></div>
      </div>

      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="p-3 rounded-lg bg-white/50 backdrop-blur-sm">
            <Icon className="w-6 h-6" />
          </div>
          {trend && (
            <span className={`text-sm font-semibold ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {trend.isPositive ? '+' : ''}{trend.value}%
            </span>
          )}
        </div>

        <div>
          <h3 className="text-3xl font-bold mb-1 text-gray-900">{value}</h3>
          <p className="text-sm text-gray-600 font-medium">{label}</p>
        </div>
      </div>
    </motion.div>
  )
}