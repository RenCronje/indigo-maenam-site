import TrackingPixels from '@/components/analytics/TrackingPixels'
import { getTrackingConfig } from '@/lib/tracking'

export default async function TrackingPixelsLoader() {
  const config = await getTrackingConfig()
  return <TrackingPixels config={config} />
}
