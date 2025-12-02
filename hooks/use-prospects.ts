"use client"

import { useState, useEffect } from "react"

export interface Prospect {
  id: string
  name: string
  value: number
  customerName: string
  department: string
  lastUpdate: string // Stored as ISO string
  remark: string
  createdAt: number
  daysLeft: number
}

const STORAGE_KEY = "prospect-tracking-app"
const EXPIRY_DAYS = 30
const MS_PER_DAY = 1000 * 60 * 60 * 24

// Helper to generate a timestamp relative to "days ago"
const daysAgo = (days: number) => Date.now() - (days * MS_PER_DAY)
// Helper to get YYYY-MM-DD for mock data
const dateStrAgo = (days: number) => new Date(daysAgo(days)).toISOString().split('T')[0]

export function useProspects() {
  const [prospects, setProspects] = useState<Prospect[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load prospects from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)

    if (stored && stored !== "[]") {
      try {
        setProspects(JSON.parse(stored))
      } catch (e) {
        console.error("Failed to parse prospects from localStorage:", e)
      }
    } else {
      // --- PRELOAD DATA ---
      // Only runs if storage is empty
      const mockData: Prospect[] = [
        {
          id: "1",
          name: "Q4 Licensing Expansion",
          customerName: "Acme Corp",
          department: "IT Infrastructure",
          value: 15000,
          remark: "Budget approved, waiting on legal.",
          lastUpdate: dateStrAgo(2),
          createdAt: daysAgo(28),
          daysLeft: 2,
        },
        {
          id: "2",
          name: "Cloud Migration Pilot",
          customerName: "Globex Inc",
          department: "Engineering",
          value: 5000,
          remark: "POC successful.",
          lastUpdate: dateStrAgo(5),
          createdAt: daysAgo(15),
          daysLeft: 15,
        },
        {
          id: "3",
          name: "SaaS Subscription",
          customerName: "Stark Ind",
          department: "R&D",
          value: 2500,
          remark: "Initial meeting set.",
          lastUpdate: dateStrAgo(0),
          createdAt: daysAgo(1),
          daysLeft: 29,
        }
      ]
      setProspects(mockData)
    }
    setIsLoading(false)
  }, [])

  // Save prospects to localStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prospects))
    }
  }, [prospects, isLoading])

  // Calculate remaining days for each prospect
  const getProspectsWithDecay = () => {
    const now = Date.now()
    return prospects.map((prospect) => {
      const ageInMs = now - prospect.createdAt
      const ageInDays = Math.floor(ageInMs / MS_PER_DAY)
      const daysLeft = Math.max(0, EXPIRY_DAYS - ageInDays)
      return { ...prospect, daysLeft }
    })
  }

  const addProspect = (data: { 
    name: string, 
    value: number, 
    customerName: string, 
    department: string, 
    lastUpdate: string, 
    remark: string,
    daysLeft: number 
  }) => {

    const ageInDays = EXPIRY_DAYS - data.daysLeft
    // We add a small buffer (1000ms) to ensure the math floor calculation hits the right integer
    const backdatedCreatedAt = Date.now() - (ageInDays * MS_PER_DAY) - 1000

    const newProspect: Prospect = {
      id: Date.now().toString(),
      ...data,
      createdAt: backdatedCreatedAt, // Use the calculated past date
      daysLeft: data.daysLeft, 
    }
    setProspects([...prospects, newProspect])
  }

  const removeProspect = (id: string) => {
    setProspects(prospects.filter((p) => p.id !== id))
  }

  const updateProspect = (id: string, updatedData: Partial<Prospect>) => {
    setProspects(prev => prev.map(p => {
      if (p.id !== id) return p;
      
      // If the 'lastUpdate' date changed, we should probably recalculate 'createdAt' 
      // so the circle jumps back up (restoring days based on the new date).
      let newCreatedAt = p.createdAt;
      if (updatedData.daysLeft !== undefined) {
          const targetAgeDays = EXPIRY_DAYS - updatedData.daysLeft
          newCreatedAt = Date.now() - (targetAgeDays * MS_PER_DAY)
      }

      return {
        ...p,
        ...updatedData,
        createdAt: newCreatedAt
      }
    }))
  }

  const restoreDays = (id: string) => {
    setProspects(prospects.map((p) => (p.id === id ? { ...p, createdAt: Date.now() } : p)))
  }

  // Add a seeded Reset function (Optional - used to reset demo state easily)
  const resetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
  }

  const getMaxValue = () => {
    return Math.max(...getProspectsWithDecay().map((p) => p.value), 0)
  }

  return {
    prospects: getProspectsWithDecay(),
    isLoading,
    addProspect,
    updateProspect,
    removeProspect,
    restoreDays,
    getMaxValue,
    resetDemo // Exported if you want to bind this to a button in the UI
  }
}