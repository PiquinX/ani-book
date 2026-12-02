import CardSettingsPanel from '@/Components/Settings/CardSettingsPanel'
import { getAnimes } from '@/lib/actions/animeActions'
import { getBooks } from '@/lib/actions/bookActions'
import { animeIsFinishedOptions } from '@/lib/consts'
import { getAnimeWatchStatusDisplay } from '@/lib/utils'

export default async function SettingsPage() {
    const [animes, books] = await Promise.all([getAnimes(), getBooks()])

    const firstAnime = animes && animes.length > 0 ? animes[0] : null
    const firstBook = books && books.length > 0 ? books[0] : null

    const sampleAnime = firstAnime
        ? {
            title: firstAnime.title,
            poster: firstAnime.poster,
            rate: firstAnime.averageRate,
            createdAt: firstAnime.createdAt,
            emissionStatus: firstAnime.isFinished
                ? animeIsFinishedOptions.finished
                : animeIsFinishedOptions.notFinished,
            watchStatus: getAnimeWatchStatusDisplay(firstAnime.isFinished, firstAnime.isWatched),
            seasons: firstAnime.seasons,
            watchedAt: firstAnime.watchedAt || []
        }
        : undefined

    const sampleBook = firstBook
        ? {
            title: firstBook.title,
            poster: firstBook.poster,
            rate: firstBook.rate,
            createdAt: firstBook.createdAt,
            readAt: firstBook.readAt || []
        }
        : undefined

    return <CardSettingsPanel sampleAnime={sampleAnime} sampleBook={sampleBook} />
}
