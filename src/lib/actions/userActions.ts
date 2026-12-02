'use server'

import { User } from "next-auth"
import { getServerSession } from "next-auth/next"
import { authOptions } from "@/app/api/auth/[...nextauth]/route"
import { APIstring, DEFAULT_CARD_SETTINGS } from "../consts"
import { CardSettings } from "../definitions"

export const onLogin = async (data: User) => {
    await fetch(`${APIstring}/user`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
}

export const getUserCardSettings = async (): Promise<CardSettings> => {
    const session = await getServerSession(authOptions)
    const email = session?.user?.email

    if (!email) {
        return { ...DEFAULT_CARD_SETTINGS }
    }

    try {
        const response = await fetch(`${APIstring}/user/settings/${encodeURIComponent(email)}`, {
            cache: 'no-store'
        })

        if (!response.ok) {
            return { ...DEFAULT_CARD_SETTINGS }
        }

        const data = await response.json()
        return {
            ...DEFAULT_CARD_SETTINGS,
            ...data
        }
    } catch (err) {
        console.error('Failed to load card settings:', err)
        return { ...DEFAULT_CARD_SETTINGS }
    }
}

export const updateUserCardSettings = async (
    cardSettings: CardSettings
): Promise<{ success: boolean; settings?: CardSettings; error?: string }> => {
    const session = await getServerSession(authOptions)
    const email = session?.user?.email

    if (!email) {
        return { success: false, error: 'Unauthorized' }
    }

    try {
        const response = await fetch(`${APIstring}/user/settings/${encodeURIComponent(email)}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ cardSettings })
        })

        const data = await response.json()

        if (!response.ok || data.errorMessage) {
            return {
                success: false,
                error: data.errorMessage || 'Failed to save card settings'
            }
        }

        return {
            success: true,
            settings: {
                ...DEFAULT_CARD_SETTINGS,
                ...data
            }
        }
    } catch (err) {
        console.error('Failed to update card settings:', err)
        return {
            success: false,
            error: 'Unexpected error while saving settings'
        }
    }
}
