"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { Prospect, useProspects } from "@/hooks/use-prospects"
import { ProspectCircle } from "@/components/prospect-circle"
import { ProspectInputModal } from "@/components/prospect-input-modal"
import { ProspectDetailsModal } from "@/components/prospect-details-modal"

export default function Home() {
  const { prospects, isLoading, addProspect, removeProspect, updateProspect, getMaxValue } = useProspects()
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)
  const [selectedProspect, setSelectedProspect] = useState<Prospect | null>(null)
  const [editingId, setEditingId] = useState<string | null>(null)

  // Ensure component is mounted before rendering (hydration fix)
  useEffect(() => {
    setIsMounted(true)
  }, [])

  if (!isMounted || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-gray-500">Loading...</div>
      </div>
    )
  }

  const handleEdit = (id: string) => {
    setEditingId(id)
    setIsModalOpen(true)
  }

  // Helper to open modal for adding (reset ID)
  const handleAdd = () => {
    setEditingId(null)
    setIsModalOpen(true)
  }

  // Find the data object if we are editing
  const prospectToEdit = editingId 
    ? prospects.find(p => p.id === editingId) 
    : undefined

  const maxValue = getMaxValue()

  return (
    <main className="h-screen w-screen overflow-hidden flex flex-col bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900">
      {/* Header */}
      <header className="flex-none sticky top-0 z-30 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-700 shadow-sm">
        <div className="max-w-full px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold">Prospect Tracker</h1>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Manage your business prospects with expiring value
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Prospects: {prospects.length}</p>
              <p className="text-lg font-semibold">
                ${prospects.reduce((sum, p) => sum + p.value, 0).toLocaleString()}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <div className="flex-1 relative w-full">
        {prospects.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <div className="text-center">
              <h2 className="text-2xl font-bold mb-2">No prospects yet</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Click the button below to add your first prospect</p>
            </div>
          </div>
        ) : (
          <>
            {/* Prospects container with horizontal scroll */}
            <div className="absolute inset-0 overflow-x-auto overflow-y-hidden">
              <div className="flex h-full items-stretch gap-12 px-8 py-4 min-w-max">
                {[...prospects].reverse().map((prospect) => (
                  <ProspectCircle
                    key={prospect.id}
                    id={prospect.id}
                    name={prospect.name}
                    value={prospect.value}
                    daysLeft={prospect.daysLeft}
                    maxValue={maxValue}
                    onEdit={handleEdit}
                    onRemove={removeProspect}
                    onViewDetails={() => setSelectedProspect(prospect)}
                  />
                ))}
              </div>
            </div>

            {/* Expiry notice
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 text-sm text-blue-800 dark:text-blue-300">
              Each prospect expires in 30 days. Click any circle to restore its days and prevent it from expiring.
            </div> */}
          </>
        )}
      </div>

      {/* Floating Action Button */}
      <motion.button
        onClick={handleAdd}
        className="fixed bottom-6 right-6 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all z-20"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Add new prospect"
      >
        <span className="text-2xl">+</span>
      </motion.button>

      {/* Input modal */}
      <ProspectInputModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        initialData={prospectToEdit} // Pass the found data
        onSubmit={(data) => {
          if (editingId) {
            updateProspect(editingId, data)
          } else {
            addProspect(data)
          }
          setIsModalOpen(false)
        }}
      />
      {/* Details modal */}
      <ProspectDetailsModal
        isOpen={!!selectedProspect}
        prospect={selectedProspect}
        onClose={() => setSelectedProspect(null)}
      />
    </main>
  )
}
