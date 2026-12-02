'use client'

import { useState, useEffect, useCallback } from 'react'
import { CardSettings } from '@/lib/definitions'
import { DEFAULT_CARD_SETTINGS } from '@/lib/consts'
import { useCardSettings } from '@/context/CardSettingsContext'

export function useCardSettingsForm() {
    const { settings, isLoaded, isSaving, updateSettings, resetSettings } = useCardSettings()
    const [draft, setDraft] = useState<CardSettings>(settings)
    const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

    useEffect(() => {
        setDraft(settings)
    }, [settings])

    const hasChanges = JSON.stringify(draft) !== JSON.stringify(settings)

    const toggleSetting = useCallback((key: keyof CardSettings) => {
        setStatusMessage(null)
        setDraft(prev => ({
            ...prev,
            [key]: !prev[key]
        }))
    }, [])

    const applyPreset = useCallback((preset: Partial<CardSettings>) => {
        setStatusMessage(null)
        setDraft(prev => ({
            ...prev,
            ...preset
        }))
    }, [])

    const handleSave = useCallback(async () => {
        setStatusMessage(null)
        const res = await updateSettings(draft)
        if (res.success) {
            setStatusMessage({ type: 'success', text: 'Card preferences saved!' })
        } else {
            setStatusMessage({ type: 'error', text: res.error || 'Failed to save preferences.' })
        }
    }, [draft, updateSettings])

    const handleReset = useCallback(async () => {
        setStatusMessage(null)
        setDraft({ ...DEFAULT_CARD_SETTINGS })
        const res = await resetSettings()
        if (res.success) {
            setStatusMessage({ type: 'success', text: 'Reset to default preferences.' })
        } else {
            setStatusMessage({ type: 'error', text: res.error || 'Failed to reset preferences.' })
        }
    }, [resetSettings])

    return {
        draft,
        isLoaded,
        isSaving,
        hasChanges,
        statusMessage,
        toggleSetting,
        applyPreset,
        handleSave,
        handleReset
    }
}
