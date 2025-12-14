'use client'

import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef, useEffect, useState } from 'react'
import { Ship, Wrench, Globe, TrendingUp } from 'lucide-react'

function Counter({ end, duration = 2 }: { end: number; duration?: number }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) {
        requestAnimationFrame(step)
      }
    }
    requestAnimationFrame(step)
  }, [isInView, end, duration])

  return <span ref={ref}>{count}</span>
}

export default function StatsSection() {
  const stats = [
    {
      icon: Ship,
      value: 500,
      suffix: '+',
      label: 'Tàu đã sửa chữa',
      description: 'Các loại tàu chở hàng, dầu, container',
      color: 'text-cyan',
    },
    {
      icon: Wrench,
      value: 250,
      suffix: '+',
      label: 'Dự án hoàn thành',
      description: 'Sửa chữa lớn và bảo dưỡng định kỳ',
      color: 'text-technical',
    },
    {
      icon: Globe,
      value: 10,
      suffix: '+',
      label: 'Khách hàng quốc tế',
      description: 'Từ Châu Á, Châu Âu, Châu Mỹ',
      color: 'text-cyan',
    },
    {
      icon: TrendingUp,
      value: 99,
      suffix: '%',
      label: 'Độ hài lòng',
      description: 'Khách hàng đánh giá cao dịch vụ',
      color: 'text-technical',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-navy rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-cyan/30 card-hover">
                {/* Icon */}
                <div className="mb-6">
                  <div className="relative inline-block">
                    <div className={`absolute inset-0 ${stat.color.replace('text-', 'bg-')}/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all`}></div>
                    <div className="relative bg-gradient-to-br from-navy/5 to-cyan/5 p-4 rounded-2xl">
                      <stat.icon className={`w-10 h-10 ${stat.color}`} />
                    </div>
                  </div>
                </div>

                {/* Counter */}
                <div className="mb-3">
                  <div className="text-5xl font-heading font-black text-navy mb-1">
                    <Counter end={stat.value} />
                    {stat.suffix}
                  </div>
                  <div className="text-lg font-semibold text-steel">{stat.label}</div>
                </div>

                {/* Description */}
                <p className="text-gray-600 text-sm leading-relaxed">{stat.description}</p>

                {/* Decorative line */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
