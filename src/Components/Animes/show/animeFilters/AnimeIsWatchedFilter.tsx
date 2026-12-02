import { ControlledSelect } from "@/Components/forms/ControlledSelect"
import { animeIsWatchedOptionsFilter, FILTERPARAMSOPTIONS } from "@/lib/consts"
import { useRouter, useSearchParams } from "next/navigation"
import { useId } from "react"

const AnimeIsWatchedFilter = () => {
    const id = useId()
    const searchParams = useSearchParams()
    const { replace } = useRouter()

    const isWatched = searchParams.get(FILTERPARAMSOPTIONS.isWatched) || animeIsWatchedOptionsFilter.default

    const handleUpdateIsWatched = (newValue: string) => {
        const params = new URLSearchParams(searchParams)

        if (newValue == animeIsWatchedOptionsFilter.default) params.delete(FILTERPARAMSOPTIONS.isWatched)
        else params.set(FILTERPARAMSOPTIONS.isWatched, newValue)

        replace(`/animes?${params.toString()}`, {
            scroll: false
        })
    }

    return (
        <div className='flex flex-col gap-4 py-6 px-4 border-b border-[#333333]'>
            <div>
                <h4 className='pb-2 border-b-2 border-black w-max'>Watch Status</h4>
            </div>
            <div className='flex justify-center'>
                <ControlledSelect
                    id={id}
                    onOptionChange={handleUpdateIsWatched}
                    name="watch-status-select"
                    width="w-full"
                    value={isWatched}
                    options={Object.values(animeIsWatchedOptionsFilter)}
                />
            </div>
        </div>
    )
}

export default AnimeIsWatchedFilter
