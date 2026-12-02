'use client'

import Link from 'next/link'
import React from 'react'
import { RateTier } from '@/Components/Animes/show/RateTier'
import { Date } from '@/Components/show/Date'
import { MediaCardProps } from '@/lib/definitions'
import { getLatestDateString } from '@/lib/utils'
import { useCardSettings } from '@/context/CardSettingsContext'
import Image from 'next/image'
import { motion } from 'framer-motion'

export const MediaCard: React.FC<MediaCardProps> = ({
    title,
    poster,
    rate,
    createdAt,
    href,
    extraInfo,
    emissionStatus,
    watchStatus,
    seasons,
    watchDates,
    watchDatesLabel,
    settingsOverride,
    disableLink = false
}) => {
    const { settings: contextSettings } = useCardSettings()
    const settings = settingsOverride ?? contextSettings

    const validDates = (watchDates || []).filter(Boolean)
    const latestDate = getLatestDateString(validDates)
    const watchCount = validDates.length

    const showEmission = settings.showEmissionStatus && Boolean(emissionStatus)
    const showWatch = settings.showWatchStatus && Boolean(watchStatus)
    const showSeasons = settings.showSeasons && seasons !== undefined
    const hasRightInfo = showEmission || showWatch || showSeasons || Boolean(extraInfo)
    const showMiddleRow = settings.showRate || hasRightInfo

    const showWatchDateRow = settings.showWatchDate && Boolean(latestDate)
    const showWatchCountOnlyRow = !settings.showWatchDate && settings.showWatchCount && watchCount > 0
    const showCreatedAtRow = settings.showCreatedAt
    const showFooter = showWatchDateRow || showWatchCountOnlyRow || showCreatedAtRow

    const cardContent = (
        <motion.div
            className="w-full h-full p-5 flex flex-col gap-5 bg-[#000000] rounded-sm border border-[#333333] relative text-white"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover="hover"
            variants={{
                hover: {
                    scale: 1.05,
                    borderColor: '#1111FF',
                    boxShadow: '0 0 25px 5px rgba(17,17,255,0.5)',
                    zIndex: 20,
                }
            }}
            transition={{ type: 'spring', stiffness: 300, damping: 35 }}
            style={{ transformOrigin: 'center center', backfaceVisibility: 'hidden' }}
        >
            <div className="pointer-events-none contents">
                <h4 className="truncate h-8 font-bold select-none">{title}</h4>

                <div className="relative w-full h-[360px] md:h-[400px] overflow-hidden">
                    {settings.alwaysColorPoster ? (
                        <Image
                            className="rounded-sm object-cover absolute inset-0"
                            src={poster}
                            alt={title}
                            fill
                            sizes="(max-width: 768px) 100vw, 33vw"
                            style={{ backfaceVisibility: 'hidden' }}
                        />
                    ) : (
                        <>
                            <Image
                                className="rounded-sm object-cover absolute inset-0 grayscale"
                                src={poster}
                                alt={title}
                                fill
                                sizes="(max-width: 768px) 100vw, 33vw"
                                style={{ backfaceVisibility: 'hidden' }}
                            />
                            {/* Colour layer inherits the parent's "hover" variant automatically */}
                            <motion.div
                                className="absolute inset-0"
                                initial={{ opacity: 0 }}
                                variants={{ hover: { opacity: 1 } }}
                                transition={{ duration: 0.25, ease: 'easeInOut' }}
                            >
                                <Image
                                    className="rounded-sm object-cover"
                                    src={poster}
                                    alt=""
                                    fill
                                    sizes="(max-width: 768px) 100vw, 33vw"
                                    style={{ backfaceVisibility: 'hidden' }}
                                    aria-hidden
                                />
                            </motion.div>
                        </>
                    )}
                </div>

                {showMiddleRow && (
                    <div className={`flex font-bold items-center select-none ${settings.showRate ? 'justify-between' : 'justify-start'}`}>
                        {settings.showRate && (
                            <p className="font-bold text-lg">
                                <RateTier rate={rate} />
                            </p>
                        )}
                        {hasRightInfo && (
                            <div className={`flex flex-col leading-tight gap-0.5 ${settings.showRate ? 'items-end text-right' : 'items-start text-left'}`}>
                                {showEmission && <span className="text-sm">{emissionStatus}</span>}
                                {showWatch && <span className="text-xs text-gray-400 font-medium">{watchStatus}</span>}
                                {showSeasons && (
                                    <span className="text-xs text-gray-500 font-medium">
                                        {seasons} {seasons === 1 ? 'season' : 'seasons'}
                                    </span>
                                )}
                                {extraInfo && <div className="text-sm">{extraInfo}</div>}
                            </div>
                        )}
                    </div>
                )}

                {showFooter && (
                    <div className="flex flex-col gap-1 w-full text-sm select-none">
                        {showWatchDateRow && latestDate && (
                            <div className="flex w-full justify-between items-center text-gray-300">
                                <span>
                                    {watchDatesLabel || 'Watched'}
                                    {settings.showWatchCount && watchCount > 0 ? ` (${watchCount}x)` : ''}:
                                </span>
                                <Date date={latestDate} />
                            </div>
                        )}
                        {showWatchCountOnlyRow && (
                            <div className="flex w-full justify-between items-center text-gray-300">
                                <span>{watchDatesLabel === 'Read' ? 'Times read' : 'Times watched'}:</span>
                                <span className="font-semibold">{watchCount}x</span>
                            </div>
                        )}
                        {showCreatedAtRow && (
                            <div className="flex w-full justify-between text-gray-400">
                                Created at: <Date date={createdAt} />
                            </div>
                        )}
                    </div>
                )}
            </div>
        </motion.div>
    )

    if (disableLink) {
        return <div className="block w-full h-full outline-none">{cardContent}</div>
    }

    return (
        <Link href={href} scroll={false} className="block w-full h-full outline-none">
            {cardContent}
        </Link>
    )
}
