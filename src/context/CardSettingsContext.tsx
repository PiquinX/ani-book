'use client'

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { useSession } from 'next-auth/react'
import { CardSettings } from '@/lib/definitions'
import { CARD_SETTINGS_STORAGE_KEY, DEFAULT_CARD_SETTINGS } from '@/lib/consts'
import { getUserCardSettings, updateUserCardSettings } from '@/lib/actions/userActions'

interface CardSettingsContextType {
    settings: CardSettings
    isLoaded: boolean
    isSaving: boolean
    updateSettings: (nextSettings: CardSettings) => Promise<{ success: boolean; error?: string }>
    resetSettings: () => Promise<{ success: boolean; error?: string }>
}

const CardSettingsContext = createContext<CardSettingsContextType | undefined>(undefined)

export function CardSettingsProvider({ children }: { children: React.ReactNode }) {
    const { data: session, status } = useSession()
    const [settings, setSettings] = useState<CardSettings>(DEFAULT_CARD_SETTINGS)
    const [isLoaded, setIsLoaded] = useState(false)
    const [isSaving, setIsSaving] = useState(false)

    const userEmail = session?.user?.email
    const storageKey = userEmail ? `${CARD_SETTINGS_STORAGE_KEY}_${userEmail}` : CARD_SETTINGS_STORAGE_KEY

    useEffect(() => {
        if (status === 'loading') return

        let isMounted = true

        // Instant hydration from localStorage
        try {
            const cached = window.localStorage.getItem(storageKey)
            if (cached) {
                const parsed = JSON.parse(cached)
                if (isMounted) {
                    setSettings({ ...DEFAULT_CARD_SETTINGS, ...parsed })
                }
            }
        } catch {
            // Ignore malformed cache
        }

        if (status !== 'authenticated') {
            setIsLoaded(true)
            return
        }

        // Sync authoritative settings from MongoDB
        getUserCardSettings()
            .then((remoteSettings) => {
                if (!isMounted) return
                setSettings(remoteSettings)
                try {
                    window.localStorage.setItem(storageKey, JSON.stringify(remoteSettings))
                } catch {
                    // Ignore storage quota errors
                }
            })
            .finally(() => {
                if (isMounted) setIsLoaded(true)
            })

        return () => {
            isMounted = false
        }
    }, [status, storageKey])

    const updateSettings = useCallback(async (nextSettings: CardSettings) => {
        const merged = { ...DEFAULT_CARD_SETTINGS, ...nextSettings }
        setSettings(merged)
        try {
            window.localStorage.setItem(storageKey, JSON.stringify(merged))
        } catch {
            // Ignore storage errors
        }

        setIsSaving(true)
        try {
            const result = await updateUserCardSettings(merged)
            if (result.success && result.settings) {
                setSettings(result.settings)
                try {
                    window.localStorage.setItem(storageKey, JSON.stringify(result.settings))
                } catch {
                    // Ignore
                }
            }
            return { success: result.success, error: result.error }
        } finally {
            setIsSaving(false)
        }
    }, [storageKey])

    const resetSettings = useCallback(async () => {
        return updateSettings({ ...DEFAULT_CARD_SETTINGS })
    }, [updateSettings])

    return (
        <CardSettingsContext.Provider value={{ settings, isLoaded, isSaving, updateSettings, resetSettings }}>
            {children}
        </CardSettingsContext.Provider>
    )
}

export function useCardSettings() {
    const context = useContext(CardSettingsContext)
    if (!context) {
        return {
            settings: DEFAULT_CARD_SETTINGS,
            isLoaded: true,
            isSaving: false,
            updateSettings: async () => ({ success: false, error: 'Provider missing' }),
            resetSettings: async () => ({ success: false, error: 'Provider missing' })
        }
    }
    return context
}
