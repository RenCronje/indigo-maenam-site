'use client'

import { useEffect, useState } from 'react'
import HnwiLeadForm from '@/components/forms/HnwiLeadForm'
import type { VillaPlot } from '@/lib/villas-data'

export default function EnquireFormClient({ plots }: { plots: VillaPlot[] }) {
  const [params, setParams] = useState<{ plot: string; purpose: string; step: string }>({
    plot: '',
    purpose: '',
    step: '',
  })

  useEffect(() => {
    try {
      const sp = new URLSearchParams(window.location.search)
      setParams({
        plot: (sp.get('plot') || '').trim(),
        purpose: (sp.get('purpose') || '').trim(),
        step: (sp.get('step') || '').trim(),
      })
    } catch {
      /* ignore */
    }
  }, [])

  return (
    <HnwiLeadForm
      key={`${params.plot}|${params.purpose}|${params.step}`}
      defaultPlot={params.plot}
      defaultPurpose={params.purpose}
      defaultStepLabel={params.step}
      plots={plots}
    />
  )
}
