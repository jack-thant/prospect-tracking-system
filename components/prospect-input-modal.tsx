"use client"

import type React from "react"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

// Define the shape of the data submitted back to the parent
export interface ProspectFormData {
  name: string
  value: number
  customerName: string
  department: string
  lastUpdate: string
  remark: string
}

interface ProspectInputModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: ProspectFormData) => void
}

export function ProspectInputModal({ isOpen, onClose, onSubmit }: ProspectInputModalProps) {
  // State for all fields
  const [formData, setFormData] = useState({
    name: "",
    value: "",
    customerName: "",
    department: "",
    lastUpdate: new Date().toISOString().split('T')[0], // Default to today
    remark: ""
  })
  
  const [error, setError] = useState("")

  // Generic change handler for all inputs
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    // Validation
    if (!formData.name.trim()) {
      setError("Prospect name is required")
      return
    }
    if (!formData.customerName.trim()) {
      setError("Customer name is required")
      return
    }

    const numValue = Number.parseFloat(formData.value)
    if (isNaN(numValue) || numValue <= 0) {
      setError("Value must be a positive number")
      return
    }

    // Submit Object
    onSubmit({
      name: formData.name.trim(),
      customerName: formData.customerName.trim(),
      department: formData.department.trim(),
      lastUpdate: formData.lastUpdate,
      remark: formData.remark.trim(),
      value: numValue
    })

    // Reset Form
    setFormData({
      name: "",
      value: "",
      customerName: "",
      department: "",
      lastUpdate: new Date().toISOString().split('T')[0],
      remark: ""
    })
    onClose()
  }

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
            className="fixed inset-0 bg-black/50 z-40"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 flex items-center justify-center z-50 p-4"
          >
            <div className="bg-white dark:bg-slate-900 rounded-lg shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <h2 className="text-xl font-bold mb-4">Add New Prospect</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  
                  {/* Row 1: Prospect Name & Customer Name */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Prospect Name *</label>
                      <Input
                        name="name"
                        placeholder="e.g., Q4 Expansion"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Customer Name *</label>
                      <Input
                        name="customerName"
                        placeholder="e.g., Acme Corp"
                        value={formData.customerName}
                        onChange={handleChange}
                        className="w-full"
                      />
                    </div>
                  </div>

                  {/* Row 2: Department & Value */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Department</label>
                      <Input
                        name="department"
                        placeholder="e.g., Marketing"
                        value={formData.department}
                        onChange={handleChange}
                        className="w-full"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5">Deal Value *</label>
                      <div className="relative">
                        <span className="absolute left-3 top-1.5 text-gray-500">$</span>
                        <Input
                          name="value"
                          type="number"
                          placeholder="0.00"
                          value={formData.value}
                          onChange={handleChange}
                          className="w-full pl-7"
                          step="0.01"
                          min="0"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Row 3: Last Update Date */}
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Last Update</label>
                    <Input
                      name="lastUpdate"
                      type="date"
                      value={formData.lastUpdate}
                      onChange={handleChange}
                      className="w-full block"
                    />
                  </div>

                  {/* Row 4: Remarks */}
                  <div>
                    <label className="block text-sm font-medium mb-1.5">Remarks</label>
                    <textarea
                      name="remark"
                      rows={3}
                      placeholder="Enter any additional notes..."
                      value={formData.remark}
                      onChange={handleChange}
                      className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                    />
                  </div>

                  {/* Error message */}
                  {error && <div className="text-red-500 text-sm font-medium">{error}</div>}

                  {/* Buttons */}
                  <div className="flex gap-3 pt-2">
                    <Button type="button" variant="outline" onClick={onClose} className="flex-1 bg-transparent">
                      Cancel
                    </Button>
                    <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                      Add Prospect
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}