import { useLanguage } from '../context/LanguageContext'
import { useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'

interface TrackingStep {
  key: string
  label: string
  done: boolean
  current: boolean
}


export default function OrderTracking() {
  const { t } = useLanguage()
  const { orderId } = useParams<{ orderId: string }>()

  // Sample order data - in a real app this would come from an API
  const [steps, setSteps] = useState<TrackingStep[]>(() => {
    const defaultSteps: TrackingStep[] = [
      { key: 'confirmed', label: t('orderTracking.statusConfirmed'), done: true, current: false },
      { key: 'measured', label: t('orderStatus.measured'), done: false, current: false },
      { key: 'cutting', label: t('orderStatus.cutting'), done: false, current: false },
      { key: 'stitching', label: t('orderStatus.stitching'), done: false, current: false },
      { key: 'ready', label: t('orderStatus.ready'), done: false, current: false },
      { key: 'delivered', label: t('orderStatus.delivered'), done: false, current: false },
    ]
    return defaultSteps
  })

  // Update step states based on order status
  useEffect(() => {
    if (!orderId) return

    // Simulate API call to get order status
    const statuses: Record<string, 'confirmed' | 'measured' | 'cutting' | 'stitching' | 'ready' | 'delivered'> = {
      '1': 'confirmed',
      '2': 'measured',
      '3': 'cutting',
      '4': 'stitching',
      '5': 'ready',
      '6': 'delivered',
    }

    const status = statuses[orderId] || 'confirmed'
    const stepMap: Record<string, number> = {
      confirmed: 0,
      measured: 1,
      cutting: 2,
      stitching: 3,
      ready: 4,
      delivered: 5,
    }

    const index = stepMap[status] || 0
    setSteps(prev => prev.map((step, i) => ({
      ...step,
      done: i < index,
      current: i === index,
    })))
  }, [orderId])

  return (
    <section
      className="pb-24"
      aria-labelledby="order-tracking-title"
      role="region"
      aria-label="Order tracking"
    >
      <div className="bg-cream dark:bg-indigo min-h-screen p-4" style={{ touchAction: 'none' }}>
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <header className="mb-24">
            <h2 id="order-tracking-title" className="font-heading text-3xl sm:text-4xl font-bold text-indigo mb-6">
              {t('orderTracking.title')}
            </h2>

            {/* Order ID display */}
            {orderId && (
              <div className="card gradient-wash-indigo rounded-lg p-6 mb-8">
                <p className="font-body text-sm text-ink-light mb-2">
                  {t(`common.orderId.${orderId}`)}
                </p>
                <p className="font-medium text-indigo">
                  {t('orderTracking.statusConfirmed')}
                </p>
              </div>
            )}
          </header>

          {/* Tracking Steps */}
          <div className="mb-16">
            <p className="font-body text-sm text-ink-light mb-4">
              {t('orderTracking.statusConfirmed')}
            </p>
            <div className="space-y-3">
              {steps.map((step, i) => (
                <div
                  key={step.key}
                  className={`flex items-center gap-3 ${step.done ? 'opacity-100' : 'opacity-50'} ${step.current ? 'animate-pulse-soft' : ''}`}
                >
                  <div className="relative flex-shrink-0">
                    <div
                      className="w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all"
                      style={{
                        borderColor: step.done ? '#14B8A6' : '#1B1B2F30',
                        background: step.done ? '#14B8A6' : 'transparent',
                      }}
                    >
                      {step.done && (
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="white"
                          strokeWidth="3"
                        >
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      )}
                    </div>
                    {/* Connecting line */}
                    {i < steps.length - 1 && (
                      <div
                        className="absolute left-3 top-8 w-0.5 h-12"
                        style={{ background: step.done ? '#14B8A6' : '#1B1B2F15' }}
                      />
                    )}
                  </div>
                  <span className="font-medium text-sm">
                    {step.label}
                  </span>
                  {step.current && (
                    <span className="badge bg-indigo/10 text-indigo text-xs ml-auto">Current</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Action buttons */}
          <div className="space-y-4">
            <button
              className="btn-primary w-full sm:w-auto"
              onClick={() => alert('Share before & after would open here')}
            >
              {t('orderTracking.shareBeforeAfter')}
            </button>
            <div className="pt-4 border-t border-cream/10">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-ink/30 text-indigo focus:ring-indigo"
                />
                <span className="text-sm text-ink-light">
                  {t('orderTracking.keepMemory')}
                </span>
              </label>
              <p className="text-xs text-ink-light mt-2 text-center">
                {t('orderTracking.keepMemoryDesc')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}