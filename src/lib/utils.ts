import {
    ANILIST_API_URL,
    EXCLUSION_KEYWORDS,
    JIKAN_API_BASE_URL,
    animeIsFinishedOptions,
    animeIsFinishedOptionsFilter,
    animeIsWatchedOptionsFilter,
    animeWatchDisplayLabels,
    sortOptions
} from './consts';
import { AnimeFilters, AnimeSearchResult, AnimeToShowType } from './definitions';

export const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const hasJapaneseCharacters = (text: string): boolean => {
    // Regex matches Hiragana, Katakana, and Kanji blocks
    const jpRegex = /[\u3040-\u309F\u30A0-\u30FF\u4E00-\u9FAF]/;
    return jpRegex.test(text);
};

export const parseAnimeListText = (text: string): string[] => {
    const lines = text.split('\n');
    const validTitles: string[] = [];

    for (const line of lines) {
        let isValid = true;
        const lowerLine = line.toLowerCase();

        for (const keyword of EXCLUSION_KEYWORDS) {
            if (lowerLine.includes(keyword)) {
                isValid = false;
                break;
            }
        }

        if (isValid) {
            const trimmed = line.trim();
            if (trimmed.length > 0) {
                validTitles.push(trimmed);
            }
        }
    }

    return validTitles;
};

export const fetchAniListAnime = async (query: string, limit: number = 5): Promise<AnimeSearchResult[]> => {
    const gqlQuery = `
        query ($search: String, $perPage: Int) {
            Page(page: 1, perPage: $perPage) {
                media(search: $search, type: ANIME, sort: SEARCH_MATCH) {
                    id
                    idMal
                    title {
                        romaji
                        english
                        native
                    }
                    startDate {
                        year
                    }
                    format
                    coverImage {
                        extraLarge
                        large
                        medium
                    }
                }
            }
        }
    `;

    try {
        const res = await fetch(ANILIST_API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: JSON.stringify({
                query: gqlQuery,
                variables: {
                    search: query,
                    perPage: limit
                }
            })
        });

        if (!res.ok) {
            return [];
        }

        const data = await res.json();
        const mediaList = data?.data?.Page?.media || [];

        return mediaList.map((anime: any) => ({
            mal_id: anime.idMal || anime.id,
            title: anime.title?.romaji || anime.title?.english || anime.title?.native || '',
            title_english: anime.title?.english || anime.title?.romaji || null,
            title_japanese: anime.title?.native || null,
            year: anime.startDate?.year || null,
            type: anime.format || null,
            images: {
                jpg: {
                    image_url: anime.coverImage?.large || anime.coverImage?.extraLarge || '',
                    small_image_url: anime.coverImage?.medium || anime.coverImage?.large || '',
                    large_image_url: anime.coverImage?.extraLarge || anime.coverImage?.large || ''
                }
            }
        }));
    } catch (error) {
        console.error('Failed to fetch anime from AniList:', error);
        return [];
    }
};

export const fetchJikanAnime = async (query: string, limit: number = 1): Promise<AnimeSearchResult[]> => {
    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 3000);

        const res = await fetch(`${JIKAN_API_BASE_URL}/anime?q=${encodeURIComponent(query)}&limit=${limit}`, {
            signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (!res.ok) {
            return fetchAniListAnime(query, limit);
        }
        const data = await res.json();

        // Format the output here to decouple API structure from the application
        const formattedResults: AnimeSearchResult[] = (data.data || []).map((anime: any) => ({
            mal_id: anime.mal_id,
            title: anime.title,
            title_english: anime.title_english || null,
            title_japanese: anime.title_japanese || null,
            year: anime.year || null,
            type: anime.type || null,
            images: {
                jpg: {
                    image_url: anime.images?.jpg?.image_url || '',
                    small_image_url: anime.images?.jpg?.small_image_url || '',
                    large_image_url: anime.images?.jpg?.large_image_url || ''
                }
            }
        }));

        if (formattedResults.length === 0) {
            return fetchAniListAnime(query, limit);
        }

        return formattedResults;
    } catch (error) {
        return fetchAniListAnime(query, limit);
    }
};

export const fetchMediaData = async (query: string, limit: number = 5, type: 'anime' | 'book'): Promise<any[]> => {
    if (type === 'anime') {
        return fetchJikanAnime(query, limit);
    } else if (type === 'book') {
        try {
            const res = await fetch(`https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&limit=${limit}`);
            if (!res.ok) {
                return [];
            }
            const data = await res.json();

            // Format the output specifically for books
            const formattedResults = (data.docs || []).map((doc: any, index: number) => {
                let imageUrl = '';
                if (doc.cover_i) {
                    imageUrl = `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`;
                }

                return {
                    id: doc.key || String(index),
                    title: doc.title || '',
                    author: doc.author_name && doc.author_name.length > 0 ? doc.author_name[0] : null,
                    description: '', // OpenLibrary search API typically doesn't return full descriptions
                    publishedDate: doc.first_publish_year ? String(doc.first_publish_year) : null,
                    images: {
                        image_url: imageUrl
                    }
                };
            });

            return formattedResults;
        } catch (error) {
            console.error('Failed to fetch books:', error);
            return [];
        }
    }
    return [];
};

export const getAnimeWatchStatusDisplay = (isFinished: boolean, isWatched?: boolean): string => {
    if (isWatched) {
        return isFinished ? animeWatchDisplayLabels.completed : animeWatchDisplayLabels.upToDate;
    }
    return animeWatchDisplayLabels.notFinished;
};

export const getRate = (rate: string): number => {
    if (rate === 'S+') return 100
    if (rate === 'S') return 93
    if (rate === 'A') return 88
    if (rate === 'B') return 83
    if (rate === 'C') return 78
    if (rate === 'D') return 70
    if (rate === 'E') return 50
    if (rate === 'F') return 45
    if (rate === "NOT RATED") return 1
    return 1
}

export const getRateTier = (rate: number): string => {
    if (rate >= 95) return 'S+'
    if (rate >= 90) return 'S'
    if (rate >= 85) return 'A'
    if (rate >= 80) return 'B'
    if (rate >= 75) return 'C'
    if (rate >= 65) return 'D'
    if (rate >= 55) return 'E'
    if (rate >= 45) return 'F'
    if (rate < 45) return "NOT RATED"
    return ''
}

export const getRateColor = (rate: number): string => {
    if (rate >= 95) return 'red-100 text-[#ff1a1a]'
    if (rate >= 90) return 'red-95 text-[#b91919]'
    if (rate >= 85) return 'text-[#7fed09]'
    if (rate >= 80) return 'text-[#ff6913]'
    if (rate >= 75) return 'text-[#f1ee2a]'
    if (rate >= 65) return 'text-[#2ffeb2]'
    if (rate >= 55) return 'text-[#8c2dff]'
    if (rate >= 45) return 'text-[#000000]'
    if (rate < 45) return 'text-[#ff2de6]'
    return ''
}

export const parseDateTimestamp = (dateStr: string): number | null => {
    if (!dateStr) return null;
    const parts = dateStr.split('-');
    if (parts.length === 3) {
        const y = parseInt(parts[0], 10);
        const m = parseInt(parts[1], 10) - 1;
        const d = parseInt(parts[2], 10);
        if (!isNaN(y) && !isNaN(m) && !isNaN(d)) {
            return new Date(y, m, d).getTime();
        }
    }
    const ts = new Date(dateStr).getTime();
    return isNaN(ts) ? null : ts;
};

export const getLatestWatchTimestamp = (dates?: string[]): number | null => {
    if (!dates || dates.length === 0) return null;
    const timestamps = dates
        .filter(Boolean)
        .map(parseDateTimestamp)
        .filter((ts): ts is number => ts !== null);
    if (timestamps.length === 0) return null;
    return Math.max(...timestamps);
};

export const getLatestDateString = (dates?: string[]): string | null => {
    if (!dates || dates.length === 0) return null;
    const valid = dates.filter(Boolean);
    if (valid.length === 0) return null;

    let latestStr = valid[0];
    let latestTs = parseDateTimestamp(valid[0]) ?? -Infinity;

    for (let i = 1; i < valid.length; i++) {
        const ts = parseDateTimestamp(valid[i]) ?? -Infinity;
        if (ts >= latestTs) {
            latestTs = ts;
            latestStr = valid[i];
        }
    }

    return latestStr;
};

export const filterAnimes = (animes: AnimeToShowType[], filters: AnimeFilters) => {

    if (filters.search) {
        animes = animes.filter(anime => filters.search && anime.title.toUpperCase().includes(filters.search.toUpperCase()))
    }

    if ((filters.maxSeasons != null && filters.minSeasons != null) && filters.minSeasons < filters.maxSeasons) {
        animes = animes.filter(anime => filters.maxSeasons && filters.minSeasons && (anime.seasons <= filters.maxSeasons && anime.seasons >= filters.minSeasons))
    }

    if (filters.rate) {
        animes = animes.filter(anime => getRateTier(anime.averageRate) === filters.rate)
    }

    if (filters.isFinished != animeIsFinishedOptionsFilter.default) {

        if (filters.isFinished === animeIsFinishedOptions.finished) {
            animes = animes.filter(anime => anime.isFinished)
        } else {
            animes = animes.filter(anime => !anime.isFinished)
        }

    }

    if (filters.isWatched && filters.isWatched !== animeIsWatchedOptionsFilter.default) {
        if (filters.isWatched === animeIsWatchedOptionsFilter.watchedAll) {
            animes = animes.filter(anime => Boolean(anime.isWatched))
        } else {
            animes = animes.filter(anime => getAnimeWatchStatusDisplay(anime.isFinished, anime.isWatched) === filters.isWatched)
        }
    }

    return animes
}

export const sortAnimes = (animes: AnimeToShowType[], sortBy: string | null) => {
    const sorted = [...animes];

    if (sortBy === sortOptions.dateNewToOld || sortBy === 'Date (Newest to Oldest)') {
        sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === sortOptions.dateOldToNew || sortBy === 'Date (Oldest to Newest)') {
        sorted.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    } else if (sortBy === sortOptions.watchedDateNewToOld) {
        sorted.sort((a, b) => {
            const aTime = getLatestWatchTimestamp(a.watchedAt);
            const bTime = getLatestWatchTimestamp(b.watchedAt);
            if (aTime === null && bTime === null) return 0;
            if (aTime === null) return 1;
            if (bTime === null) return -1;
            return bTime - aTime;
        });
    } else if (sortBy === sortOptions.watchedDateOldToNew) {
        sorted.sort((a, b) => {
            const aTime = getLatestWatchTimestamp(a.watchedAt);
            const bTime = getLatestWatchTimestamp(b.watchedAt);
            if (aTime === null && bTime === null) return 0;
            if (aTime === null) return 1;
            if (bTime === null) return -1;
            return aTime - bTime;
        });
    } else if (sortBy === sortOptions.rateHighToLow) {
        sorted.sort((a, b) => b.averageRate - a.averageRate);
    } else if (sortBy === sortOptions.rateLowToHigh) {
        sorted.sort((a, b) => a.averageRate - b.averageRate);
    } else if (sortBy === sortOptions.seasonsHighToLow) {
        sorted.sort((a, b) => b.seasons - a.seasons);
    } else if (sortBy === sortOptions.seasonsLowToHigh) {
        sorted.sort((a, b) => a.seasons - b.seasons);
    }

    return sorted;
};
