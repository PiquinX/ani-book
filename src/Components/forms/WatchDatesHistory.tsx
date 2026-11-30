'use client'

import React, { useState } from 'react'
import CustomDateInput from './CustomDateInput'

interface WatchDatesHistoryProps {
    name: string
    defaultDates?: string[]
    type: 'anime' | 'book'
}

export const WatchDatesHistory: React.FC<WatchDatesHistoryProps> = ({
    name,
    defaultDates = [],
    type
}) => {
    const [dates, setDates] = useState<string[]>(defaultDates)

    const getOrdinalLabel = (index: number) => {
        if (type === 'anime') {
            return index === 0 ? '1st time watched' : `Rewatch #${index}`
        }
        return index === 0 ? '1st time read' : `Re-read #${index}`
    }

    const handleAddDate = () => {
        const today = new Date()
        const yyyy = today.getFullYear()
        const mm = String(today.getMonth() + 1).padStart(2, '0')
        const dd = String(today.getDate()).padStart(2, '0')
        setDates(prev => [...prev, `${yyyy}-${mm}-${dd}`])
    }

    const handleRemoveLastDate = () => {
        if (dates.length === 0) return
        setDates(prev => prev.slice(0, -1))
    }

    const handleDateChange = (index: number, newDate: string) => {
        setDates(prev => prev.map((d, i) => (i === index ? newDate : d)))
    }

    const sectionTitle = type === 'anime' ? 'Watch Dates History' : 'Read Dates History'
    const addLabel = dates.length === 0
        ? (type === 'anime' ? 'Add Watch Date' : 'Add Read Date')
        : (type === 'anime' ? 'Add Rewatch Date' : 'Add Re-read Date')

    return (
        <div className="flex flex-col gap-4 w-full">
            <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-300">
                    {sectionTitle}
                </span>
                {dates.length > 0 && (
                    <span className="text-xs text-gray-500">
                        {dates.length} {dates.length === 1 ? 'time' : 'times'}
                    </span>
                )}
            </div>

            {dates.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {dates.map((dateValue, index) => (
                        <CustomDateInput
                            key={index}
                            name={name}
                            value={dateValue}
                            label={getOrdinalLabel(index)}
                            onChange={(newDate) => handleDateChange(index, newDate)}
                        />
                    ))}
                </div>
            )}

            <div className="flex gap-1 xs:gap-2 sm:gap-5">
                <button
                    type="button"
                    onClick={handleAddDate}
                    className="hover:bg-green-600 text-center cursor-pointer hover:text-white duration-200 w-full py-2 border-2 font-medium rounded text-green-600 border-green-600 text-sm sm:text-base"
                >
                    {addLabel}
                </button>
                <button
                    type="button"
                    onClick={handleRemoveLastDate}
                    disabled={dates.length === 0}
                    className={`${
                        dates.length === 0
                            ? 'cursor-not-allowed opacity-50'
                            : 'hover:bg-red-600 cursor-pointer hover:text-white'
                    } text-center duration-200 w-full py-2 border-2 font-medium rounded text-red-600 border-red-600 text-sm sm:text-base`}
                >
                    Remove Last
                </button>
            </div>
        </div>
    )
}

export default WatchDatesHistory
