'use client'

import React, { useState } from 'react'
import { CardSettings } from '@/lib/definitions'
import { MediaCard } from '@/Components/show/MediaCard'
import { ChevronDown, ChevronUp, Maximize2, X } from 'lucide-react'

export interface SampleAnimePreview {
    title: string
    poster: string
    rate: number
    createdAt: string
    emissionStatus: string
    watchStatus: string
    seasons: number
    watchedAt: string[]
}

export interface SampleBookPreview {
    title: string
    poster: string
    rate: number
    createdAt: string
    readAt: string[]
}

interface CardPreviewProps {
    settings: CardSettings
    sampleAnime?: SampleAnimePreview
    sampleBook?: SampleBookPreview
    variant?: 'desktop' | 'mobile'
}

const FALLBACK_ANIME: SampleAnimePreview = {
    title: 'Fullmetal Alchemist: Brotherhood',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx5114-KJTQz9AIm6Wk.jpg',
    rate: 100,
    createdAt: '2025-03-14T12:00:00.000Z',
    emissionStatus: 'Finished',
    watchStatus: 'Finished watching',
    seasons: 1,
    watchedAt: ['2025-03-14', '2026-11-10']
}

const FALLBACK_BOOK: SampleBookPreview = {
    title: 'Dune',
    poster: 'https://covers.openlibrary.org/b/id/11481354-L.jpg',
    rate: 93,
    createdAt: '2025-06-02T12:00:00.000Z',
    readAt: ['2025-07-20', '2026-10-05']
}

export const CardPreview: React.FC<CardPreviewProps> = ({
    settings,
    sampleAnime,
    sampleBook,
    variant = 'desktop'
}) => {
    const [previewTab, setPreviewTab] = useState<'anime' | 'book'>('anime')
    const [isCollapsed, setIsCollapsed] = useState(false)
    const [isFullModalOpen, setIsFullModalOpen] = useState(false)

    const anime = sampleAnime || FALLBACK_ANIME
    const book = sampleBook || FALLBACK_BOOK

    const renderCard = (compact: boolean) =>
        previewTab === 'anime' ? (
            <MediaCard
                href="/animes"
                disableLink
                compact={compact}
                title={anime.title}
                poster={anime.poster}
                rate={anime.rate}
                createdAt={anime.createdAt}
                emissionStatus={anime.emissionStatus}
                watchStatus={anime.watchStatus}
                seasons={anime.seasons}
                watchDates={anime.watchedAt.length > 0 ? anime.watchedAt : FALLBACK_ANIME.watchedAt}
                watchDatesLabel="Watched"
                settingsOverride={settings}
            />
        ) : (
            <MediaCard
                href="/books"
                disableLink
                compact={compact}
                title={book.title}
                poster={book.poster}
                rate={book.rate}
                createdAt={book.createdAt}
                watchDates={book.readAt.length > 0 ? book.readAt : FALLBACK_BOOK.readAt}
                watchDatesLabel="Read"
                settingsOverride={settings}
            />
        )

    const tabSwitcher = (
        <div className="flex items-center gap-1 p-0.5 sm:p-1 rounded border border-[#333333] bg-black">
            <button
                type="button"
                onClick={() => setPreviewTab('anime')}
                className={`px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-semibold rounded transition-colors cursor-pointer ${
                    previewTab === 'anime'
                        ? 'bg-noir-blue text-white shadow-[0_0_10px_rgba(17,17,255,0.6)]'
                        : 'text-gray-400 hover:text-white'
                }`}
            >
                Anime
            </button>
            <button
                type="button"
                onClick={() => setPreviewTab('book')}
                className={`px-2.5 sm:px-3 py-1 text-[11px] sm:text-xs font-semibold rounded transition-colors cursor-pointer ${
                    previewTab === 'book'
                        ? 'bg-noir-blue text-white shadow-[0_0_10px_rgba(17,17,255,0.6)]'
                        : 'text-gray-400 hover:text-white'
                }`}
            >
                Book
            </button>
        </div>
    )

    if (variant === 'mobile') {
        return (
            <>
                <div className="flex flex-col items-center gap-2.5 w-full">
                    {/* Compact control bar */}
                    <div className="flex items-center justify-between w-full gap-2">
                        <div className="flex items-center gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-widest text-gray-400">
                                Preview
                            </span>
                            {tabSwitcher}
                        </div>

                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => setIsFullModalOpen(true)}
                                className="flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded border border-[#333333] text-gray-300 hover:text-white hover:border-noir-blue bg-black transition-colors cursor-pointer"
                                title="View full-size card"
                            >
                                <Maximize2 className="w-3.5 h-3.5" />
                                <span className="hidden xs:inline">Full</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsCollapsed(prev => !prev)}
                                className="flex items-center gap-1 px-2 py-1 text-[11px] font-medium rounded border border-[#333333] text-gray-300 hover:text-white hover:border-noir-blue bg-black transition-colors cursor-pointer"
                                aria-expanded={!isCollapsed}
                                title={isCollapsed ? 'Show preview' : 'Hide preview'}
                            >
                                {isCollapsed ? (
                                    <>
                                        <ChevronDown className="w-3.5 h-3.5" />
                                        <span>Show</span>
                                    </>
                                ) : (
                                    <>
                                        <ChevronUp className="w-3.5 h-3.5" />
                                        <span>Hide</span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Collapsible live compact card */}
                    {!isCollapsed && (
                        <div className="w-full max-w-[300px] sm:max-w-[340px]">
                            {renderCard(true)}
                        </div>
                    )}
                </div>

                {/* Full-size preview modal for mobile */}
                {isFullModalOpen && (
                    <div
                        onClick={() => setIsFullModalOpen(false)}
                        className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-appear-fast"
                    >
                        <div
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-[340px] max-h-[92vh] overflow-y-auto flex flex-col gap-3 p-4 rounded-lg border border-noir-blue bg-black shadow-[0_0_25px_5px_rgba(0,0,255,0.6)]"
                        >
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                                        Full Preview
                                    </span>
                                    {tabSwitcher}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setIsFullModalOpen(false)}
                                    className="p-1 text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                                    aria-label="Close full preview"
                                >
                                    <X className="w-5 h-5" />
                                </button>
                            </div>
                            {renderCard(false)}
                        </div>
                    </div>
                )}
            </>
        )
    }

    return (
        <div className="flex flex-col items-center gap-4 w-full">
            <div className="flex items-center justify-between w-full max-w-[320px]">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    Live Preview
                </span>
                {tabSwitcher}
            </div>

            <div className="w-full max-w-[320px]">
                {renderCard(false)}
            </div>

            <p className="text-xs text-gray-500 text-center max-w-[320px]">
                Hover over the card to preview the interaction. Changes apply across both your Animes and Books lists.
            </p>
        </div>
    )
}

export default CardPreview
