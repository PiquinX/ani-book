'use client'

import React, { useState } from 'react'
import { CardSettings } from '@/lib/definitions'
import { MediaCard } from '@/Components/show/MediaCard'

interface CardPreviewProps {
    settings: CardSettings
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

const FALLBACK_ANIME = {
    title: 'Fullmetal Alchemist: Brotherhood',
    poster: 'https://s4.anilist.co/file/anilistcdn/media/anime/cover/large/bx5114-KJTQz9AIm6Wk.jpg',
    rate: 100,
    createdAt: '2025-03-14T12:00:00.000Z',
    emissionStatus: 'Finished',
    watchStatus: 'Finished watching',
    seasons: 1,
    watchedAt: ['2025-03-14', '2026-11-10']
}

const FALLBACK_BOOK = {
    title: 'Dune',
    poster: 'https://covers.openlibrary.org/b/id/11481354-L.jpg',
    rate: 93,
    createdAt: '2025-06-02T12:00:00.000Z',
    readAt: ['2025-07-20', '2026-10-05']
}

export const CardPreview: React.FC<CardPreviewProps> = ({
    settings,
    sampleAnime,
    sampleBook
}) => {
    const [previewTab, setPreviewTab] = useState<'anime' | 'book'>('anime')

    const anime = sampleAnime || FALLBACK_ANIME
    const book = sampleBook || FALLBACK_BOOK

    return (
        <div className="flex flex-col items-center gap-4 w-full">
            <div className="flex items-center justify-between w-full max-w-[320px]">
                <span className="text-xs font-bold uppercase tracking-widest text-gray-400">
                    Live Preview
                </span>
                <div className="flex items-center gap-1 p-1 rounded border border-[#333333] bg-black">
                    <button
                        type="button"
                        onClick={() => setPreviewTab('anime')}
                        className={`px-3 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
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
                        className={`px-3 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                            previewTab === 'book'
                                ? 'bg-noir-blue text-white shadow-[0_0_10px_rgba(17,17,255,0.6)]'
                                : 'text-gray-400 hover:text-white'
                        }`}
                    >
                        Book
                    </button>
                </div>
            </div>

            <div className="w-full max-w-[320px]">
                {previewTab === 'anime' ? (
                    <MediaCard
                        href="/animes"
                        disableLink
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
                        title={book.title}
                        poster={book.poster}
                        rate={book.rate}
                        createdAt={book.createdAt}
                        watchDates={book.readAt.length > 0 ? book.readAt : FALLBACK_BOOK.readAt}
                        watchDatesLabel="Read"
                        settingsOverride={settings}
                    />
                )}
            </div>

            <p className="text-xs text-gray-500 text-center max-w-[320px]">
                Hover over the card to preview the interaction. Changes apply across both your Animes and Books lists.
            </p>
        </div>
    )
}

export default CardPreview
