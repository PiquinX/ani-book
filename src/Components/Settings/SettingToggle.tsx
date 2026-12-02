'use client'

import React from 'react'

interface SettingToggleProps {
    label: string
    description: string
    checked: boolean
    onChange: () => void
    badge?: string
}

export const SettingToggle: React.FC<SettingToggleProps> = ({
    label,
    description,
    checked,
    onChange,
    badge
}) => {
    return (
        <div
            onClick={onChange}
            role="switch"
            aria-checked={checked}
            tabIndex={0}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onChange()
                }
            }}
            className={`flex items-center justify-between gap-3 sm:gap-4 p-3 sm:p-4 rounded-md border transition-all duration-150 cursor-pointer select-none active:scale-[0.99] ${
                checked
                    ? 'border-noir-blue/70 bg-noir-blue/10 shadow-[0_0_15px_rgba(17,17,255,0.2)]'
                    : 'border-[#333333] bg-[#000000] hover:border-gray-600'
            }`}
        >
            <div className="flex flex-col gap-0.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm sm:text-base font-semibold text-white">
                        {label}
                    </span>
                    {badge && (
                        <span className="text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded border border-[#333333] text-gray-400 bg-black">
                            {badge}
                        </span>
                    )}
                </div>
                <span className="text-xs sm:text-sm text-gray-400 leading-snug">
                    {description}
                </span>
            </div>

            <div
                className={`relative w-11 sm:w-12 h-6 rounded-full shrink-0 transition-colors duration-200 border ${
                    checked
                        ? 'bg-noir-blue border-noir-blue shadow-[0_0_12px_rgba(17,17,255,0.7)]'
                        : 'bg-zinc-900 border-[#333333]'
                }`}
            >
                <span
                    className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white transition-transform duration-200 ${
                        checked ? 'translate-x-5 sm:translate-x-6' : 'translate-x-0'
                    }`}
                />
            </div>
        </div>
    )
}

export default SettingToggle
