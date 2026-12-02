'use client'

import Input from '@/Components/forms/Input'
import { useFormState } from 'react-dom'
import { AnimeRate, AnimeUpdateType } from '@/lib/definitions'
import FormErrorMessage from '@/Components/forms/FormErrorMessage'
import { updateAnime } from '@/lib/actions/animeActions'
import TextArea from '@/Components/forms/TextArea'
import { Select } from '@/Components/forms/Select'
import { animeIsFinishedOptions, animeIsWatchedOptions, animeRateOptions } from '@/lib/consts'
import EditRateValueInput from './EditRateValueInput'
import { useId, useState, useEffect } from 'react'
import { RateSelect } from './RateSelect'
import AnimeSearchInput from '../AnimeTitleSelectionInput'
import SubmitButton from '@/Components/forms/SubmitButton'
import { useSearchParams } from 'next/navigation'
import WatchDatesHistory from '@/Components/forms/WatchDatesHistory'

export default function EditAnimeForm({ id, title, poster, rate, description, isFinished, isWatched, watchedAt, onSuccess }: AnimeUpdateType & { onSuccess?: () => void }) {
  const searchParams = useSearchParams();
  const params = new URLSearchParams(searchParams);
  const updateAnimeWithID = updateAnime.bind(null, id, params.toString())
  const initialState = {
    message: '',
    errors: {
      title: [],
      poster: [],
      rate: [],
      description: [],
      isFinished: [],
      isWatched: [],
      watchedAt: [],
      external: [],
    },
  }
  const [state, dispatch] = useFormState(updateAnimeWithID, initialState)

  useEffect(() => {
    if (state?.success && onSuccess) {
      onSuccess();
    }
  }, [state, onSuccess]);

  const [currentRate, setCurrentRate] = useState<AnimeRate[]>(rate)
  const [posterUrl, setPosterUrl] = useState(poster)

  const handleAddRate = () => {
    const newRate = structuredClone(currentRate)
    newRate.push({
      value: '',
      rate: null
    })
    setCurrentRate(newRate)
  }

  const handleRemoveRate = () => {
    if (currentRate.length === 1) return
    const newRate = structuredClone(currentRate)
    newRate.pop()
    setCurrentRate(newRate)
  }

  const selectId = useId()

  return (
    <div className='w-full sm:w-[80%] flex flex-col -4'>
      <form className='flex overflow-hidden flex-col gap-5' action={dispatch}>
        <div className='flex px-4 xs:px-6 sm:px-10 py-5 bar flex-col gap-5'>
          <AnimeSearchInput
            describedBy='anime-title-error'
            border={false}
            style='text-lg animate-appear-fast sm:text-2xl md:text-4xl text-blue-600'
            defaultValue={title}
            onSelectTitle={(title, poster) => {
              setPosterUrl(poster)
            }}
          />
          <FormErrorMessage id='anime-title-error' errors={state?.errors?.title} />

          <div className='flex gap-2 flex-col animate-appear-fast '>
            <Input
              name='anime-poster'
              placeholder='Image URL'
              describedBy='anime-poster-error'
              value={posterUrl}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPosterUrl(e.target.value)}
            />
            <img className='rounded self-center w-full px-2' src={posterUrl} alt={`${title} poster`} />
            <FormErrorMessage id='anime-poster-error' errors={state?.errors?.poster} />
          </div>

          <div className='flex flex-col gap-6 animate-appear-fast'>
            <div className='flex flex-col items-center lg:grid lg:grid-cols-rates gap-5'>
              {
                currentRate.map((value, index) => (
                  <div className='flex flex-col gap-5' key={index}>
                    <EditRateValueInput
                      defaultValue={value.value}
                      name='anime-rate-value'
                    />
                    <RateSelect
                      id={selectId + '-' + index}
                      defaultValue={value.rate || 1}
                      describedBy='anime-rate-error'
                      name='anime-rate'
                      options={Object.values(animeRateOptions)}
                    />
                  </div>
                ))
              }
            </div>
            <div className='flex gap-1 xs:gap-2 sm:gap-5'>
              <div
                className='hover:bg-green-600 text-center cursor-pointer hover:text-white duration-200 w-full py-2 border-2 font-medium rounded text-green-600 border-green-600'
                onClick={handleAddRate}
              >
                Add
              </div>
              <div
                className={`${currentRate.length === 1
                  ? 'cursor-not-allowed'
                  : 'hover:bg-red-600 cursor-pointer hover:text-white'
                  }
                      text-center  duration-200 w-full py-2 border-2 font-medium rounded text-red-600 border-red-600`
                }
                onClick={handleRemoveRate}
              >
                Remove Last
              </div>
            </div>

            <FormErrorMessage id='anime-rate-error' errors={state?.errors?.rate} />
          </div>

          <div className='flex flex-col sm:flex-row items-center justify-center gap-4 animate-appear-fast'>
            <div className='flex flex-col items-center'>
              <span className='text-xs text-gray-400 uppercase tracking-wider mb-1 font-semibold'>Emission Status</span>
              <Select
                options={Object.values(animeIsFinishedOptions)}
                defaultValue={isFinished ? animeIsFinishedOptions.finished : animeIsFinishedOptions.notFinished}
                describedBy='anime-isfinished-error'
                name='anime-isfinished'
              />
              <FormErrorMessage id='anime-isfinished-error' errors={state?.errors?.isFinished} />
            </div>

            <div className='flex flex-col items-center'>
              <span className='text-xs text-gray-400 uppercase tracking-wider mb-1 font-semibold'>Your Watch Status</span>
              <Select
                options={Object.values(animeIsWatchedOptions)}
                defaultValue={isWatched ? animeIsWatchedOptions.watched : animeIsWatchedOptions.notWatched}
                describedBy='anime-iswatched-error'
                name='anime-iswatched'
              />
              <FormErrorMessage id='anime-iswatched-error' errors={state?.errors?.isWatched} />
            </div>
          </div>

          <div className='animate-appear-fast'>
            <WatchDatesHistory
              name='anime-watched-at'
              defaultDates={watchedAt || []}
              type='anime'
            />
          </div>

          <div className='w-full h-max animate-appear-fast'>
            <TextArea
              name='anime-description'
              placeholder='Description'
              describedBy='anime-description-error'
              defaultValue={description}
            />
            <FormErrorMessage id='anime-description-error' errors={state?.errors?.rate} />
          </div>

          <FormErrorMessage id='anime-external-error' errors={state?.errors?.external} />
        </div>

        <div className='bg-[#000000] w-full px-10 pt-4 pb-8 animate-appear-fast'>
          <SubmitButton>
            UPDATE ANIME
          </SubmitButton>
        </div>
      </form>
    </div>
  )
}
