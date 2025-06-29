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

export function TranslateWidget() {
  useEffect(() => {
    const initGoogleTranslate = () => {
      // Проверяем, доступен ли Google Translate API
      // @ts-ignore
      if (!window.google || !window.google.translate) {
        console.warn('Google Translate API не загружен');
        return false;
      }

      // Создаем контейнер для виджета, если его нет
      if (!document.getElementById('google_translate_element')) {
        const div = document.createElement('div');
        div.id = 'google_translate_element';
        div.style.display = 'none';
        document.body.appendChild(div);
      }

      try {
        // @ts-ignore
        new window.google.translate.TranslateElement(
          {
            pageLanguage: 'ru',
            includedLanguages: languagesForGoogleTranslate.map((v) => v.code).join(','),
            // @ts-ignore
            layout:
              // @ts-ignore
              window.google.translate.TranslateElement.InlineLayout?.SIMPLE,
          },
          'google_translate_element'
        );
        return true;
      } catch (error) {
        console.error('Ошибка при инициализации TranslateElement:', error);
        return false;
      }
    };

    const loadGoogleTranslateScript = () => {
      // Проверяем, не загружен ли уже скрипт
      if (document.querySelector('script[src*="translate.google.com"]')) {
        return;
      }

      const script = document.createElement('script');
      script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;

      script.onerror = () => {
        console.error('Не удалось загрузить скрипт Google Translate');
      };

      // @ts-ignore
      window.googleTranslateElementInit = () => {
        const success = initGoogleTranslate();
        if (success) {
          console.log('Google Translate успешно инициализирован');
        }
      };

      document.body.appendChild(script);
    };

    // Функция с попытками инициализации через интервал
    const tryInitWithRetries = () => {
      let attempts = 0;
      const maxAttempts = 10;

      const interval = setInterval(() => {
        // @ts-ignore
        if (window.google?.translate) {
          clearInterval(interval);
          if (!document.getElementById('google_translate_element')) {
            initGoogleTranslate();
          }
          return;
        }

        attempts++;
        if (attempts >= maxAttempts) {
          clearInterval(interval);
          console.error('Превышено количество попыток загрузки Google Translate');
        }
      }, 500);
    };

    // Основная логика запуска
    // @ts-ignore
    if (window.google?.translate) {
      initGoogleTranslate();
    } else {
      loadGoogleTranslateScript();
      tryInitWithRetries();
    }

    // Очистка при размонтировании
    return () => {
      const script = document.querySelector('script[src*="translate.google.com"]');
      if (script) script.remove();

      const frame = document.querySelector('.goog-te-banner-frame');
      if (frame) frame.remove();

      // @ts-ignore
      delete window.googleTranslateElementInit;
    };
  }, []);

  return null;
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
