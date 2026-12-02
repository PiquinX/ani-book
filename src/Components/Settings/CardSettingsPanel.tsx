'use client'

import React from 'react'
import { RotateCcw, Save, CheckCircle2, AlertCircle, Sliders, Sparkles } from 'lucide-react'
import { useCardSettingsForm } from '@/hooks/useCardSettingsForm'
import SettingToggle from './SettingToggle'
import CardPreview from './CardPreview'

interface CardSettingsPanelProps {
    sampleAnime?: {
        title: string
        poster: string
        rate: number
        createdAt: string
        emissionStatus: string
        watchStatus: string
        seasons: number
        watchedAt: string[]
    }
    sampleBook?: {
        title: string
        poster: string
        rate: number
        createdAt: string
        readAt: string[]
    }
}

export const CardSettingsPanel: React.FC<CardSettingsPanelProps> = ({
    sampleAnime,
    sampleBook
}) => {
    const {
        draft,
        isSaving,
        hasChanges,
        statusMessage,
        toggleSetting,
        applyPreset,
        handleSave,
        handleReset
    } = useCardSettingsForm()

    return (
        <div className="w-full max-w-6xl mx-auto py-4 sm:py-8 px-2 sm:px-4 animate-appear-fast">
            <div className="flex flex-col gap-2 mb-8 border-b border-[#333333] pb-6">
                <div className="flex items-center gap-3">
                    <Sliders className="w-7 h-7 text-noir-blue shrink-0" />
                    <h1 className="text-2xl sm:text-3xl font-bold text-white">Card Appearance Settings</h1>
                </div>
                <p className="text-sm sm:text-base text-gray-400">
                    Choose exactly which details appear on your anime and book cards to keep your lists clean and tailored to you.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
                {/* Left Column: Controls */}
                <div className="flex flex-col gap-6">
                    {/* Quick Presets */}
                    <div className="p-4 sm:p-5 rounded-lg border border-[#333333] bg-[#000000] flex flex-col gap-3">
                        <div className="flex items-center gap-2 text-sm font-semibold text-gray-300">
                            <Sparkles className="w-4 h-4 text-noir-blue" />
                            <span>Quick Presets</span>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            <button
                                type="button"
                                onClick={() =>
                                    applyPreset({
                                        showRate: true,
                                        showEmissionStatus: false,
                                        showWatchStatus: false,
                                        showWatchDate: false,
                                        showWatchCount: false,
                                        showCreatedAt: false,
                                        showSeasons: false
                                    })
                                }
                                className="px-3 py-2 text-xs sm:text-sm font-semibold rounded border border-[#333333] text-gray-300 hover:text-white hover:border-noir-blue hover:bg-noir-blue/20 transition-all cursor-pointer"
                            >
                                Minimalist
                            </button>
                            <button
                                type="button"
                                onClick={() =>
                                    applyPreset({
                                        showRate: true,
                                        showEmissionStatus: false,
                                        showWatchStatus: true,
                                        showWatchDate: true,
                                        showWatchCount: true,
                                        showCreatedAt: false,
                                        showSeasons: false
                                    })
                                }
                                className="px-3 py-2 text-xs sm:text-sm font-semibold rounded border border-[#333333] text-gray-300 hover:text-white hover:border-noir-blue hover:bg-noir-blue/20 transition-all cursor-pointer"
                            >
                                Watch Focus
                            </button>
                            <button
                                type="button"
                                onClick={() =>
                                    applyPreset({
                                        showRate: true,
                                        showEmissionStatus: true,
                                        showWatchStatus: true,
                                        showWatchDate: true,
                                        showWatchCount: true,
                                        showCreatedAt: true,
                                        showSeasons: true
                                    })
                                }
                                className="px-3 py-2 text-xs sm:text-sm font-semibold rounded border border-[#333333] text-gray-300 hover:text-white hover:border-noir-blue hover:bg-noir-blue/20 transition-all cursor-pointer"
                            >
                                Full Details
                            </button>
                        </div>
                    </div>

                    {/* Visible Fields */}
                    <div className="flex flex-col gap-3">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400">
                            Visible Information
                        </h2>

                        <SettingToggle
                            label="Rating / Tier"
                            description="Display the score tier (S+, S, A, B...) on the card."
                            checked={draft.showRate}
                            onChange={() => toggleSetting('showRate')}
                        />

                        <SettingToggle
                            label="Watch / Read Date"
                            description="Show the most recent date when you watched or read this title."
                            checked={draft.showWatchDate}
                            onChange={() => toggleSetting('showWatchDate')}
                        />

                        <SettingToggle
                            label="Times Watched / Read"
                            description="Display how many times you've watched or read it (e.g., 2x)."
                            checked={draft.showWatchCount}
                            onChange={() => toggleSetting('showWatchCount')}
                        />

                        <SettingToggle
                            label="Watch Status"
                            description="Show whether you finished watching, are up to date, or haven't finished."
                            badge="Animes"
                            checked={draft.showWatchStatus}
                            onChange={() => toggleSetting('showWatchStatus')}
                        />

                        <SettingToggle
                            label="Emission Status"
                            description="Show whether the anime is Finished or To be animated."
                            badge="Animes"
                            checked={draft.showEmissionStatus}
                            onChange={() => toggleSetting('showEmissionStatus')}
                        />

                        <SettingToggle
                            label="Seasons Count"
                            description="Show how many rated seasons are logged on the anime card."
                            badge="Animes"
                            checked={draft.showSeasons}
                            onChange={() => toggleSetting('showSeasons')}
                        />

                        <SettingToggle
                            label="Added to List Date"
                            description="Show the 'Created at' date when you added the item to your list."
                            checked={draft.showCreatedAt}
                            onChange={() => toggleSetting('showCreatedAt')}
                        />
                    </div>

                    {/* Visual Style */}
                    <div className="flex flex-col gap-3">
                        <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400">
                            Visual Style
                        </h2>

                        <SettingToggle
                            label="Always Show Posters in Color"
                            description="Disable the default black & white noir filter on card posters."
                            checked={draft.alwaysColorPoster}
                            onChange={() => toggleSetting('alwaysColorPoster')}
                        />
                    </div>

                    {/* Status Message */}
                    {statusMessage && (
                        <div
                            className={`flex items-center gap-2 p-3 rounded border text-sm font-medium ${
                                statusMessage.type === 'success'
                                    ? 'border-green-600/60 bg-green-600/10 text-green-400'
                                    : 'border-red-600/60 bg-red-600/10 text-red-400'
                            }`}
                        >
                            {statusMessage.type === 'success' ? (
                                <CheckCircle2 className="w-4 h-4 shrink-0" />
                            ) : (
                                <AlertCircle className="w-4 h-4 shrink-0" />
                            )}
                            <span>{statusMessage.text}</span>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3 pt-2">
                        <button
                            type="button"
                            onClick={handleSave}
                            disabled={isSaving || !hasChanges}
                            className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-5 rounded border-2 font-semibold transition-all duration-200 ${
                                isSaving || !hasChanges
                                    ? 'border-[#333333] text-gray-600 cursor-not-allowed'
                                    : 'border-noir-blue text-white bg-noir-blue/20 hover:bg-noir-blue hover:shadow-[0_0_25px_5px_rgba(17,17,255,0.6)] cursor-pointer'
                            }`}
                        >
                            <Save className="w-4 h-4" />
                            <span>{isSaving ? 'Saving...' : 'Save Preferences'}</span>
                        </button>

                        <button
                            type="button"
                            onClick={handleReset}
                            disabled={isSaving}
                            className="flex items-center justify-center gap-2 py-2.5 px-5 rounded border border-[#333333] text-gray-400 hover:text-white hover:border-gray-500 transition-all duration-200 cursor-pointer font-medium"
                        >
                            <RotateCcw className="w-4 h-4" />
                            <span>Reset Defaults</span>
                        </button>
                    </div>
                </div>

                {/* Right Column: Live Card Preview */}
                <div className="lg:sticky lg:top-20 p-5 rounded-lg border border-[#333333] bg-[#000000]/80 flex justify-center">
                    <CardPreview
                        settings={draft}
                        sampleAnime={sampleAnime}
                        sampleBook={sampleBook}
                    />
                </div>
            </div>
        </div>
    )
}

export default CardSettingsPanel
