'use client'

import React, { useState, useRef, useEffect } from 'react'
import { Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { MONTH_NAMES, SHORT_MONTH_NAMES, WEEKDAY_LABELS } from '@/lib/consts'

interface CustomDateInputProps {
    name: string
    value: string
    onChange: (newDate: string) => void
    label?: string
}

const parseInitialDate = (dateStr: string) => {
    if (!dateStr) return null
    const parts = dateStr.split('-')
    if (parts.length === 3) {
        const y = parseInt(parts[0], 10)
        const m = parseInt(parts[1], 10) - 1
        const d = parseInt(parts[2], 10)
        if (!isNaN(y) && !isNaN(m) && !isNaN(d)) {
            return new Date(y, m, d)
        }
    }
    const parsed = new Date(dateStr)
    return isNaN(parsed.getTime()) ? null : parsed
}

const formatDisplayDate = (dateStr: string) => {
    const parsed = parseInitialDate(dateStr)
    if (!parsed) return 'Select date...'
    const day = String(parsed.getDate()).padStart(2, '0')
    const month = SHORT_MONTH_NAMES[parsed.getMonth()]
    const year = parsed.getFullYear()
    return `${day} ${month} ${year}`
}

const formatISO = (year: number, month: number, day: number) => {
    const m = String(month + 1).padStart(2, '0')
    const d = String(day).padStart(2, '0')
    return `${year}-${m}-${d}`
}

export const CustomDateInput: React.FC<CustomDateInputProps> = ({
    name,
    value,
    onChange,
    label
}) => {
    const parsedInitial = parseInitialDate(value)
    const now = new Date()

    const [isOpen, setIsOpen] = useState(false)
    const [viewYear, setViewYear] = useState(parsedInitial ? parsedInitial.getFullYear() : now.getFullYear())
    const [viewMonth, setViewMonth] = useState(parsedInitial ? parsedInitial.getMonth() : now.getMonth())

    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const parsed = parseInitialDate(value)
        if (parsed) {
            setViewYear(parsed.getFullYear())
            setViewMonth(parsed.getMonth())
        }
    }, [value])

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setIsOpen(false)
            }
        }
        document.addEventListener('mousedown', handleClickOutside)
        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [])

    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate()
    const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay()

    const handlePrevMonth = (e: React.MouseEvent) => {
        e.stopPropagation()
        if (viewMonth === 0) {
            setViewMonth(11)
            setViewYear(prev => prev - 1)
        } else {
            setViewMonth(prev => prev - 1)
        }
    }

    const handleNextMonth = (e: React.MouseEvent) => {
        e.stopPropagation()
        if (viewMonth === 11) {
            setViewMonth(0)
            setViewYear(prev => prev + 1)
        } else {
            setViewMonth(prev => prev + 1)
        }
    }

    const handleSelectDay = (day: number) => {
        const formatted = formatISO(viewYear, viewMonth, day)
        onChange(formatted)
        setIsOpen(false)
    }

    const handleSelectToday = (e: React.MouseEvent) => {
        e.stopPropagation()
        const today = new Date()
        setViewYear(today.getFullYear())
        setViewMonth(today.getMonth())
        onChange(formatISO(today.getFullYear(), today.getMonth(), today.getDate()))
        setIsOpen(false)
    }

    const handleClear = (e: React.MouseEvent) => {
        e.stopPropagation()
        onChange('')
        setIsOpen(false)
    }

    const currentYear = now.getFullYear()
    const years: number[] = []
    for (let y = currentYear + 1; y >= 1970; y--) {
        years.push(y)
    }

    const selectedDate = parseInitialDate(value)

    return (
        <div className="relative w-full select-none" ref={containerRef}>
            {label && (
                <span className="block text-xs font-semibold uppercase tracking-wider text-gray-400 mb-1.5">
                    {label}
                </span>
            )}
            <div
                onClick={() => setIsOpen(prev => !prev)}
                className={`w-full px-3 py-2 rounded-sm border flex items-center justify-between cursor-pointer transition-all duration-150 bg-[#000000] ${
                    isOpen
                        ? 'border-noir-blue text-white ring-1 ring-noir-blue shadow-[0_0_25px_5px_rgba(0,0,255,0.6)]'
                        : 'border-[#333333] hover:border-noir-blue/60 text-gray-300'
                }`}
            >
                <div className="flex items-center gap-2.5 truncate">
                    <Calendar className={`w-4 h-4 shrink-0 ${isOpen || value ? 'text-noir-blue' : 'text-gray-500'}`} />
                    <span className={`text-sm font-medium ${value ? 'text-white' : 'text-gray-500'}`}>
                        {formatDisplayDate(value)}
                    </span>
                </div>
                {value && (
                    <button
                        type="button"
                        onClick={handleClear}
                        className="text-gray-500 hover:text-red-500 transition-colors p-0.5 cursor-pointer"
                        title="Clear date"
                    >
                        <X className="w-3.5 h-3.5" />
                    </button>
                )}
            </div>

            <input type="hidden" name={name} value={value} />

            {isOpen && (
                <div className="absolute left-0 top-full mt-1.5 z-[120] w-72 sm:w-80 p-4 bg-[#000000] border border-noir-blue rounded-md shadow-[0_0_25px_5px_rgba(0,0,255,0.6)] animate-appear-fast">
                    {/* Header: Month & Year Navigation */}
                    <div className="flex items-center justify-between gap-1 mb-3">
                        <button
                            type="button"
                            onClick={handlePrevMonth}
                            className="p-1.5 rounded border border-[#333333] text-gray-400 hover:text-white hover:border-noir-blue hover:bg-noir-blue/20 transition-colors cursor-pointer"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>

                        <div className="flex items-center gap-1.5">
                            <select
                                value={viewMonth}
                                onChange={(e) => setViewMonth(Number(e.target.value))}
                                onClick={(e) => e.stopPropagation()}
                                className="bg-[#000000] text-white text-xs sm:text-sm font-bold border border-[#333333] focus:border-noir-blue rounded px-1.5 py-1 outline-none cursor-pointer"
                            >
                                {MONTH_NAMES.map((m, idx) => (
                                    <option key={m} value={idx} className="bg-[#000000] text-white">
                                        {m}
                                    </option>
                                ))}
                            </select>

                            <select
                                value={viewYear}
                                onChange={(e) => setViewYear(Number(e.target.value))}
                                onClick={(e) => e.stopPropagation()}
                                className="bg-[#000000] text-white text-xs sm:text-sm font-bold border border-[#333333] focus:border-noir-blue rounded px-1.5 py-1 outline-none cursor-pointer custom-scrollbar"
                            >
                                {years.map((y) => (
                                    <option key={y} value={y} className="bg-[#000000] text-white">
                                        {y}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <button
                            type="button"
                            onClick={handleNextMonth}
                            className="p-1.5 rounded border border-[#333333] text-gray-400 hover:text-white hover:border-noir-blue hover:bg-noir-blue/20 transition-colors cursor-pointer"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Weekday Headers */}
                    <div className="grid grid-cols-7 gap-1 text-center mb-1">
                        {WEEKDAY_LABELS.map((day) => (
                            <span key={day} className="text-[11px] font-bold text-gray-500 py-1">
                                {day}
                            </span>
                        ))}
                    </div>

                    {/* Days Grid */}
                    <div className="grid grid-cols-7 gap-1 text-center">
                        {Array.from({ length: firstDayOfWeek }).map((_, idx) => (
                            <div key={`empty-${idx}`} className="h-8" />
                        ))}

                        {Array.from({ length: daysInMonth }).map((_, idx) => {
                            const day = idx + 1
                            const isSelected =
                                selectedDate &&
                                selectedDate.getFullYear() === viewYear &&
                                selectedDate.getMonth() === viewMonth &&
                                selectedDate.getDate() === day

                            const isToday =
                                now.getFullYear() === viewYear &&
                                now.getMonth() === viewMonth &&
                                now.getDate() === day

                            return (
                                <button
                                    key={day}
                                    type="button"
                                    onClick={() => handleSelectDay(day)}
                                    className={`h-8 w-full rounded text-xs font-semibold flex items-center justify-center transition-all cursor-pointer ${
                                        isSelected
                                            ? 'bg-noir-blue text-white shadow-[0_0_12px_rgba(17,17,255,0.8)] border border-white/40'
                                            : isToday
                                                ? 'border border-noir-blue text-white hover:bg-noir-blue/30'
                                                : 'text-gray-300 hover:bg-noir-blue/20 hover:text-white border border-transparent hover:border-noir-blue/50'
                                    }`}
                                >
                                    {day}
                                </button>
                            )
                        })}
                    </div>

                    {/* Footer Quick Actions */}
                    <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-[#333333]">
                        <button
                            type="button"
                            onClick={handleSelectToday}
                            className="text-xs font-semibold text-blue-400 hover:text-white transition-colors cursor-pointer"
                        >
                            Today
                        </button>
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="text-xs font-medium text-gray-400 hover:text-white transition-colors cursor-pointer"
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default CustomDateInput
