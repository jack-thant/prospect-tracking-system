"use client"

import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import type { Prospect } from "@/hooks/use-prospects" // Adjust path if needed

interface ProspectDetailsModalProps {
  prospect: Prospect | null
  isOpen: boolean
  onClose: () => void
}

export function ProspectDetailsModal({ prospect, isOpen, onClose }: ProspectDetailsModalProps) {
  if (!prospect) return null

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-50 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none"
          >
            <div className="bg-white dark:bg-slate-900 rounded-xl shadow-2xl max-w-md w-full overflow-hidden pointer-events-auto border border-slate-200 dark:border-slate-800">
              
              {/* Header with Color Coding based on urgency */}
              <div className={`h-2 w-full ${prospect.daysLeft < 10 ? 'bg-red-500' : prospect.daysLeft < 20 ? 'bg-amber-500' : 'bg-emerald-500'}`} />
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{prospect.name}</h2>
                    <p className="text-slate-500 dark:text-slate-400 font-medium">{prospect.customerName}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      ${prospect.value.toLocaleString()}
                    </div>
                    <div className="text-sm text-slate-500">
                      {prospect.daysLeft} days left
                    </div>
                  </div>
                </div>

                {/* Details Grid */}
                <div className="grid grid-cols-2 gap-4 mb-6 bg-slate-50 dark:bg-slate-800/50 p-4 rounded-lg">
                  <div>
                    <label className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Department</label>
                    <p className="font-medium">{prospect.department || "N/A"}</p>
                  </div>
                  <div>
                    <label className="text-xs font-semibold uppercase text-slate-400 tracking-wider">Last Update</label>
                    <p className="font-medium">{prospect.lastUpdate}</p>
                  </div>
                </div>

                {/* Remarks Section */}
                <div className="mb-8">
                  <label className="text-xs font-semibold uppercase text-slate-400 tracking-wider block mb-2">Remarks / Notes</label>
                  <div className="p-3 border border-slate-200 dark:border-slate-700 rounded-md bg-slate-50 dark:bg-slate-900 text-sm text-slate-700 dark:text-slate-300 min-h-[80px]">
                    {prospect.remark || "No remarks provided."}
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex gap-3">
                  <Button onClick={onClose} className="w-full" variant="outline">
                    Close
                  </Button>
                  {/* You could add an 'Edit' button here later */}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}