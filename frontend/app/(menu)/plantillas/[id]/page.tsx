'use client'

import { use } from 'react'
import { PlantillaDetalle } from '@/Plantillas/PlantillaDetalle'

interface PageProps {
  params: Promise<{ id: string }>
}

export default function PlantillaDetallePage({ params }: PageProps) {
  const { id } = use(params)
  return <PlantillaDetalle id={parseInt(id)} />
}
