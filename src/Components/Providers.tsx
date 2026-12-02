"use client"

import { SessionProvider } from "next-auth/react"
import { LoaderProvider } from "@/context/LoaderContext"
import { CardSettingsProvider } from "@/context/CardSettingsContext"
import LoaderOverlay from "@/Components/ui/LoaderOverlay"

export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <SessionProvider>
            <CardSettingsProvider>
                <LoaderProvider>
                    <LoaderOverlay />
                    {children}
                </LoaderProvider>
            </CardSettingsProvider>
        </SessionProvider>
    )
}
