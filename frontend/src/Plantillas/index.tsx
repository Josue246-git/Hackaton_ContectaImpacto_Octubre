'use client'

import React, { useState } from 'react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { PlantillasHeader } from './components/PlantillasHeader'
import { PlantillasSearch } from './components/PlantillasSearch'
import { PlantillasTable } from './components/PlantillasTable'
import { PlantillaMakerModal } from './components/PlantillaMakerModal'
import { PlantillaEditModal } from './components/PlantillaEditModal'
import { DeleteConfirmModal } from './components/DeleteConfirmModal'
import { usePlantillas } from './hooks/usePlantillas'
import { filterPlantillas } from './utils/plantillas.utils'

const Plantillas = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)
  const rowsPerPage = 10

  const {
    plantillas,
    loading,
    selectedPlantilla,
    plantillaToClone,
    isCreateModalOpen,
    setIsCreateModalOpen,
    isEditModalOpen,
    setIsEditModalOpen,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    handleCreate,
    handleClone,
    handleEdit,
    handleDelete,
    handleSavePlantilla,
    handleUpdatePlantilla,
    confirmDelete
  } = usePlantillas()

  const filteredPlantillas = filterPlantillas(plantillas, searchTerm)

  return (
    <TooltipProvider>
      <div className="p-6 space-y-6">
        <PlantillasHeader onCreateClick={handleCreate} />

        <PlantillasSearch
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <PlantillasTable
          plantillas={filteredPlantillas}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={setPage}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onClone={handleClone}
        />

        <PlantillaMakerModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSave={handleSavePlantilla}
          loading={loading}
          plantillaToClone={plantillaToClone}
        />

        <PlantillaEditModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          plantilla={selectedPlantilla}
          onSave={handleUpdatePlantilla}
          loading={loading}
        />

        <DeleteConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          selectedPlantilla={selectedPlantilla}
          onConfirm={confirmDelete}
          loading={loading}
        />
      </div>
    </TooltipProvider>
  )
}

export default Plantillas
