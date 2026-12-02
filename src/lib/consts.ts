export const animeIsFinishedOptions = {
  finished: 'Finished',
  notFinished: 'To be animated'
}

export const animeIsWatchedOptions = {
  watched: 'Finished watching',
  notWatched: 'Not finished watching'
}

export const animeWatchDisplayLabels = {
  completed: 'Finished watching',
  upToDate: 'Up to date',
  notFinished: 'Not finished watching'
}

export const navigationLinks = [
  // { name: 'Movies', href: '/movies' },
  // { name: 'Series', href: '/series' },
  { name: 'Books', href: '/books' },
  { name: 'Animes', href: '/animes' }
]

export const APIstring = process.env.APISTRING

const rateOptions = {
  S_PLUS: 'S+',
  S: 'S',
  A: 'A',
  B: 'B',
  C: 'C',
  D: 'D',
  E: 'E',
  F: 'F',
}

export const animeRateOptions = {
  ...rateOptions,
  DONT_WATCH: 'DONT WATCH'
}

export const bookRateOptions = {
  ...rateOptions,
  DONT_READ: "DONT READ"
}

export const sortOptions = {
  dateNewToOld: 'Date Added (Newest to Oldest)',
  dateOldToNew: 'Date Added (Oldest to Newest)',
  watchedDateNewToOld: 'Watch Date (Most Recent)',
  watchedDateOldToNew: 'Watch Date (Oldest First)',
  rateHighToLow: 'Rate Score (High to Low)',
  rateLowToHigh: 'Rate Score (Low to High)',
  seasonsHighToLow: 'Amount of seasons (High to Low)',
  seasonsLowToHigh: 'Amount of seasons (Low to High)'
}

export const animeIsFinishedOptionsFilter = {
  default: 'Default',
  finished: 'Finished',
  notFinished: 'To be animated'
}

export const animeIsWatchedOptionsFilter = {
  default: 'Default',
  watchedAll: 'Watched (Finished / Up to date)',
  completed: 'Finished watching',
  upToDate: 'Up to date',
  notFinished: 'Not finished watching'
}

export const FILTERPARAMSOPTIONS = {
  search: 'search',
  minSeasons: 'minseasons',
  maxSeasons: 'maxseasons',
  rate: 'rate',
  isFinished: 'isfinished',
  isWatched: 'iswatched',
  sort: 'sortedby'
}

export const EXCLUSION_KEYWORDS = [
  // English
  'to watch:', 'watched:', 'to finish:',
  // Spanish
  'por ver:', 'visto:', 'por terminar:', 'viendo:',
  // Japanese
  '見る予定:', '見た:', '完了:', '視聴中:'
]

export const JIKAN_API_BASE_URL = 'https://api.jikan.moe/v4'
export const ANILIST_API_URL = 'https://graphql.anilist.co'
export const FETCH_DELAY_MS = 500

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
]

export const SHORT_MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
]

export const WEEKDAY_LABELS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']

export const DEFAULT_CARD_SETTINGS = {
  showRate: true,
  showEmissionStatus: true,
  showWatchStatus: true,
  showWatchDate: true,
  showWatchCount: true,
  showCreatedAt: true,
  showSeasons: false,
  alwaysColorPoster: false
}

export const CARD_SETTINGS_STORAGE_KEY = 'anibook_card_settings'
