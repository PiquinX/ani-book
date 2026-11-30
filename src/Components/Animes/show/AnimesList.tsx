import { animeIsFinishedOptions } from '@/lib/consts'
import { AnimeWithoutRate, AnimesListProps } from '@/lib/definitions'
import { getAnimeWatchStatusDisplay } from '@/lib/utils'
import React from 'react'
import AddCard from '@/Components/show/AddCard'
import { MediaCard } from '@/Components/show/MediaCard'

export const AnimesList: React.FC<AnimesListProps> = ({ animes }) => {
    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams);

    return (
        <div
            className="grid grid-cols-responsive gap-8"
            data-testid='animes-list'
        >
            {
                animes.map(anime => (
                    <Anime anime={anime} key={anime.id} />
                ))
            }
            <AddCard link={`/animes/add-anime?${params.toString()}`} />
        </div>
    )
}

import { useSearchParams } from 'next/navigation';

const Anime = ({ anime }: { anime: AnimeWithoutRate }) => {
    const searchParams = useSearchParams();
    const params = new URLSearchParams(searchParams);

    const emissionLabel = anime.isFinished ? animeIsFinishedOptions.finished : animeIsFinishedOptions.notFinished;
    const watchStatusLabel = getAnimeWatchStatusDisplay(anime.isFinished, anime.isWatched);

    return (
        <MediaCard
            href={`/animes/edit-anime/${anime.id}?${params.toString()}`}
            title={anime.title}
            poster={anime.poster}
            rate={anime.averageRate}
            createdAt={anime.createdAt}
            watchDates={anime.watchedAt}
            watchDatesLabel="Watched"
            extraInfo={
                <div className="flex flex-col items-end text-right leading-tight gap-0.5">
                    <span>{emissionLabel}</span>
                    <span className="text-xs text-gray-400 font-medium">{watchStatusLabel}</span>
                </div>
            }
            key={anime.id}
        />
    )
}
