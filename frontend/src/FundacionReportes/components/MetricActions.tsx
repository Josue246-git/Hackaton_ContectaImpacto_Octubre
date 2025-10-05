import React from 'react'

interface MetricActionsProps {
  metricName: string
}

export const MetricActions: React.FC<MetricActionsProps> = ({
  metricName
}) => {
  return (
    <div className="flex flex-col gap-1">
      <div className="text-center text-white font-semibold text-xs px-2 py-1">
        {metricName}
      </div>
    </div>
  )
}