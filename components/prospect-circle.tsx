"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"

interface ProspectCircleProps {
    id: string
    name: string
    value: number
    daysLeft: number
    maxValue: number
    onRemove: (id: string) => void
    onViewDetails: (id: string) => void
    onEdit: (id: string) => void
}

export function ProspectCircle({
    id,
    name,
    value,
    daysLeft,
    maxValue,
    onRemove,
    onViewDetails,
    onEdit, // <--- Destructure here
}: ProspectCircleProps) {
    const [isHovered, setIsHovered] = useState(false)

    // ... (Size, Color, and Flex calculations remain the same) ...
    const sizePercentage = maxValue > 0 ? (value / maxValue) * 100 : 50
    const circleSize = Math.max(180, (sizePercentage / 100) * 300)
    
    const colorIntensity = daysLeft / 30
    const getCircleColor = () => {
        if (colorIntensity > 0.66) return "from-emerald-500 to-emerald-600"
        if (colorIntensity > 0.33) return "from-amber-500 to-amber-600"
        return "from-red-500 to-red-600"
    }

    const flexTop = 30 - daysLeft
    const flexBottom = Math.max(0, daysLeft)

    return (
        <motion.div
            className="h-full flex flex-col items-center w-min min-w-[140px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 0 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
        >
            <motion.div
                animate={{ flex: flexTop }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="w-px" 
            />

            <div className="relative z-10 my-2"> 
                {/* Main Circle - Opens Details */}
                <motion.button
                    layout
                    onClick={() => onViewDetails(id)} 
                    className={`relative rounded-full flex items-center justify-center cursor-pointer transition-shadow bg-gradient-to-br ${getCircleColor()} shadow-lg hover:shadow-xl`}
                    style={{ width: circleSize, height: circleSize }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    <div className="flex flex-col items-center justify-center gap-2 pointer-events-none">
                        <span className="text-white font-semibold text-center px-4 text-sm md:text-base leading-tight">
                            {name}
                        </span>
                        <span className="text-white font-bold text-lg md:text-2xl">
                            ${value.toLocaleString()}
                        </span>
                        <span className="text-white text-xs opacity-75 md:text-sm">
                            {daysLeft}d left
                        </span>
                    </div>
                </motion.button>

                {daysLeft === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute -top-8 left-0 right-0 text-center text-red-600 font-semibold text-sm bg-white/80 rounded-full py-0.5 border border-red-200"
                    >
                        Expired
                    </motion.div>
                )}

                {/* --- ACTION BUTTONS ROW --- */}
                <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 flex items-center justify-center h-10 gap-2 w-max px-4">
                    <AnimatePresence>
                        {isHovered && (
                            <>
                                {/* Edit Button (Replaces Restore) */}
                                <motion.button
                                    initial={{ opacity: 0, y: -10, scale: 0.8 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -5, scale: 0.8 }}
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        onEdit(id)
                                    }}
                                    className="px-4 py-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 shadow-md text-xs font-bold rounded-full hover:bg-blue-100 transition-colors whitespace-nowrap"
                                >
                                    Edit
                                </motion.button>

                                {/* Remove Button */}
                                <motion.button
                                    initial={{ opacity: 0, y: -10, scale: 0.8 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, y: -5, scale: 0.8 }}
                                    transition={{ delay: 0.05 }}
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        onRemove(id)
                                    }}
                                    className="px-3 py-1.5 bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 border border-red-200 dark:border-red-900 shadow-md text-xs font-medium rounded-full hover:bg-red-100 transition-colors whitespace-nowrap"
                                >
                                    Remove
                                </motion.button>
                            </>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <motion.div
                animate={{ flex: flexBottom }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="relative w-px border-l-2 border-dashed border-gray-300 dark:border-slate-600"
            >
                {daysLeft > 0 && (
                     // ... Arrow and dot ...
                    <div className="absolute -top-1 left-1/2 -translate-x-1/2 text-gray-300 dark:text-slate-600">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 21l-12-18h24z" />
                        </svg>
                    </div>
                )}
                 {daysLeft > 0 && (
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-gray-300 dark:bg-slate-600" />
                 )}
            </motion.div>
        </motion.div>
    )
}