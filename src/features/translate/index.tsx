import { useGetUser, useUpdateUser } from '../profile/api'
import { useGetCountries, useGetCurrencies, useGetLanguages } from '../utils/api';
import { useEffect, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { URL_SITE } from '../../shared/constants/constants'
import { TCommon } from '../../shared/services/types'
import { ReactSelect } from '../../shared/ui/form/react-select'
import { tokenParse } from '../../shared/utils'
import { languagesForGoogleTranslate } from './constants'
import { changeLanguage } from './help'
import Cookies from 'js-cookie';

// @ts-ignore
//TODO обязательно разобраться с ошибкой window is not defined
// if (window.google && google.translate) {
//   // @ts-ignore
//   google.translate.TranslateService.prototype.showBanner = function () {
//     return false
//   }

//   // Отключаем обработчик выделения текста
//   document.onmouseup = null
//   document.onselectionchange = null
// }

export function TranslateWidget() {
  useEffect(() => {
    const initGoogleTranslate = () => {
      // Проверяем, загружен ли API перевода
      // @ts-ignore
      if (!window.google || !window.google.translate) {
        return false
      }

      // Создаем элемент для виджета (если его нет)
      if (!document.getElementById('google_translate_element')) {
        const div = document.createElement('div')
        div.id = 'google_translate_element'
        div.style.display = 'none'
        document.body.appendChild(div)
      }

      // Инициализируем виджет
      // @ts-ignore
      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'ru',
          includedLanguages: languagesForGoogleTranslate.map((v) => v.code).join(','),
          // @ts-ignore
          layout:
            // @ts-ignore
            window.google?.translate?.TranslateElement?.InlineLayout &&
            // @ts-ignore
            window.google?.translate?.TranslateElement?.InlineLayout.SIMPLE,
        },
        'google_translate_element'
      )
      // Отключаем весь функционал всплывающего переводчика

      return true
    }

    // Если API уже загружен
    // @ts-ignore
    if (window.google?.translate) {
      initGoogleTranslate()
      return
    }

    // Загружаем API если его нет
    const script = document.createElement('script')
    script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit'
    script.async = true
    script.onerror = () => console.error('Failed to load Google Translate API')

    // Глобальная функция обратного вызова
    // @ts-ignore
    window.googleTranslateElementInit = () => {
      if (initGoogleTranslate()) {
        console.log('Google Translate initialized successfully')
      }
    }

    document.body.appendChild(script)

    return () => {
      // Удаляем скрипт и виджет при размонтировании
      const script = document.querySelector('script[src*="translate.google.com"]')
      if (script) script.remove()

      const frame = document.querySelector('.goog-te-banner-frame')
      if (frame) frame.remove()

      // @ts-ignore
      delete window.googleTranslateElementInit
    }
  }, [])

  return null
}

interface LanguageTranslateSelectProps {
  authState: boolean
}

export function LanguageTranslateSelect({ authState }: LanguageTranslateSelectProps) {
  const { userData } = useGetUser()
  const info = tokenParse()
  const { updateUserAsync } = useUpdateUser(info.user_id)
  const { data: dataLanguages } = useGetLanguages()

  const defaultValue = Cookies.get('googtrans')

  const { data: countries } = useGetCountries()
  const { data: currencies } = useGetCurrencies()

  const form = useForm()

  const countryList = useMemo(() => {
    const selectOptions = dataLanguages?.map((v) => {
      const country = countries?.find((item) => item.id === v.country_id)?.flag

      const value = languagesForGoogleTranslate.find((item) => item.name === v.name)?.code

      return {
        value: value!,
        flag: `${URL_SITE}${country}`,
        label: v.original_name,
      }
    })

    const result = selectOptions?.filter((v) => v.value)
    return result || []
  }, [dataLanguages, countries])

  const handleLanguageChange = async (selectedOption: TCommon.TOption) => {
    if (userData && authState) {
      const spokenValue = dataLanguages?.find((v) => v.original_name === selectedOption.label)?.id

      if (spokenValue) {
        await updateUserAsync({ spoken_language_id: spokenValue })
      }
    }

    changeLanguage(selectedOption.value.toString())
  }

  useEffect(() => {
    const rus = countryList.find((v) => v.value === 'ru')

    if (userData && authState) {
      const userSpoken = userData?.spoken_language?.original_name
      const language = countryList.find((v) => v.label === userSpoken)

      const codeCountry = defaultValue?.split('/')?.[2]
      const country = countryList.find((v) => v.value === codeCountry)

      form.setValue('language', language || country || rus)
    } else if (!defaultValue) {
      form.setValue('language', rus)
    } else {
      const codeCountry = defaultValue.split('/')[2]
      const country = countryList.find((v) => v.value === codeCountry)

      form.setValue('language', country || rus)
    }
  }, [userData, countryList, defaultValue, authState])

  return (
    <>
      <TranslateWidget />
      <ReactSelect
        name="language"
        control={form.control}
        label="Выберите язык"
        options={countryList}
        withoutMargin
        onSelectChange={handleLanguageChange}
      />
    </>
  )
}
