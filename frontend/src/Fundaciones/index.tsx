'use client'

import React, { useState } from 'react'
import { TooltipProvider } from '@/components/ui/tooltip'
import { FundacionesHeader } from './components/FundacionesHeader'
import { FundacionesSearch } from './components/FundacionesSearch'
import { FundacionesTable } from './components/FundacionesTable'
import { FundacionFormModal } from './components/FundacionFormModal'
import { DeleteConfirmModal } from './components/DeleteConfirmModal'
import { useFundaciones } from './hooks/useFundaciones'
import { filterFundaciones } from './utils/fundaciones.utils'

const Fundaciones = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)
  const rowsPerPage = 10

  const {
    fundaciones,
    loading,
    selectedFundacion,
    formData,
    setFormData,
    isModalOpen,
    setIsModalOpen,
    isDeleteModalOpen,
    setIsDeleteModalOpen,
    handleCreate,
    handleEdit,
    handleDelete,
    handleSubmit,
    confirmDelete
  } = useFundaciones()

  const filteredFundaciones = filterFundaciones(fundaciones, searchTerm)

  return (
    <TooltipProvider>
      <div className="p-6 space-y-6">
        <FundacionesHeader onCreateClick={handleCreate} />

        <FundacionesSearch
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
        />

        <FundacionesTable
          fundaciones={filteredFundaciones}
          page={page}
          rowsPerPage={rowsPerPage}
          onPageChange={setPage}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        <FundacionFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          selectedFundacion={selectedFundacion}
          formData={formData}
          onFormDataChange={setFormData}
          onSubmit={handleSubmit}
          loading={loading}
        />

        <DeleteConfirmModal
          isOpen={isDeleteModalOpen}
          onClose={() => setIsDeleteModalOpen(false)}
          selectedFundacion={selectedFundacion}
          onConfirm={confirmDelete}
          loading={loading}
        />
      </div>
    </TooltipProvider>
  )
}

export default Fundaciones