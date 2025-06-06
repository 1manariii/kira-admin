import clsx from 'clsx'
import { useUpdateUser } from '../../../profile/api/useUpdateUser'
import { LanguageTranslateSelect } from '../../../translate'
import { useGetCountries, useGetCurrencies } from '../../../utils/api'
import Cookies from 'js-cookie'
import { FC, useContext, useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import CommonContext from '../../../../services/AuthContext'
import { URL_SITE } from '../../../../shared/constants/constants'
import { TCommon, TUser } from '../../../../shared/services/types'

import { FormWrapper } from '../../../../shared/ui/form/form-wrapper'
import { ReactSelect } from '../../../../shared/ui/form/react-select'
import { tokenParse } from '../../../../shared/utils'

interface IProps {
  isOpen: boolean
  onClose: () => void
  userData?: TUser.Data
}

export const LanguageSelect: FC<IProps> = ({ isOpen, onClose, userData }) => {
  const KIRA_CURRENCY = JSON.parse(Cookies.get('kira_currency') || '{}')
  const KIRA_COUNTRY = Cookies.get('kira-country')
    ? JSON.parse(Cookies.get('kira-country') || '{}')
    : ''
  const info = tokenParse()
  const methods = useForm()
  const { updateUserAsync } = useUpdateUser(info.user_id)
  const [isRender, setIsRender] = useState(false)

  const { data: countries } = useGetCountries()
  const { data: currencies } = useGetCurrencies()

  const { onChangeCurrencyApp, authState } = useContext(CommonContext)

  const currencyList = useMemo(() => {
    const selectOptions = currencies?.map((country) => {
      const flag = countries?.find((v) => v.id === country.country_id)?.flag

      return {
        value: country.id,
        flag: `${URL_SITE}${flag}`,
        label: `${country.id}`,
      }
    })

    return selectOptions || []
  }, [currencies, countries])

  const countryList = useMemo(() => {
    const selectOptions =
      countries && currencies
        ? countries?.map((country) => {
            return {
              value: country.id,
              flag: `${URL_SITE}${country.flag}`,
              label: `${country.name}`,
            }
          })
        : []

    return selectOptions
  }, [currencies, countries])

  useEffect(() => {
    if (!userData) return

    if (userData?.country) {
      const userCountry = countryList.find((v) => v.value === userData.country.id)

      if (userCountry) {
        setIsRender(true)
        onChangeCountry(userCountry)
        methods.setValue('country', userCountry)
      }
    }

    if (userData?.currency) {
      const userCurrency = currencyList.find((v) => v.value === userData.currency.id)
      if (userCurrency) {
        setIsRender(true)
        onChangeCurrency(userCurrency)
        methods.setValue('currency', userCurrency)
      }
    }
  }, [userData?.currency?.id, userData?.country?.id])

  const onChangeCurrency = async (data: TCommon.TOption) => {
    if (!userData?.currency) return
    try {
      if (isRender) {
        await updateUserAsync({
          currency_id: data.label,
        })
      }
    } catch (error) {
      console.log(error)
    }

    Cookies.set('kira_currency', JSON.stringify(data))
    window.dispatchEvent(new Event('cookiechange'))
    onChangeCurrencyApp(data)
  }

  const onChangeCountry = async (data: TCommon.TOption) => {
    if (!userData?.country) return

    try {
      if (isRender) {
        await updateUserAsync({ country_id: data.value.toString() })
      }
    } catch (error) {
      console.log(error)
    }

    window.dispatchEvent(new Event('cookiechange'))
    Cookies.set('kira-country', JSON.stringify(data.value))
  }

  const onClick = () => {
    const isAuthApp = Cookies.get('kira_login')
    const token = Cookies.get('kira_access_token')

    const currentHost = window.location.hostname
    const protocol = window.location.protocol
    const port = window.location.port ? `:${window.location.port}` : ''

    const isLocalhost = currentHost === 'localhost' || currentHost.endsWith('.localhost')
    let baseDomain

    if (isLocalhost) {
      baseDomain = 'localhost'
    } else {
      const parts = currentHost.split('.')
      baseDomain = parts.slice(-2).join('.')
    }

    const targetHost = `id.${baseDomain}`
    const targetPath = isAuthApp ? '/login' : '/register'
    const targetUrl = `${protocol}//${targetHost}${port}${targetPath}`
    if (!token) {
      window.location.href = targetUrl
    }
  }

  useEffect(() => {
    if (Object.keys(KIRA_CURRENCY).length) {
      methods.setValue('currency', KIRA_CURRENCY)
    }
  }, [KIRA_CURRENCY])

  useEffect(() => {
    if (!!KIRA_COUNTRY && countryList.length) {
      methods.setValue(
        'country',
        countryList.find((v) => v.value === KIRA_COUNTRY)
      )
    }
  }, [KIRA_COUNTRY, countryList])

  return (
    <div className={clsx('settings-list', isOpen && 'active')}>
      <LanguageTranslateSelect authState={authState} />

      {authState ? (
        <>
          <FormWrapper methods={methods} onSubmit={(e) => {}}>
            <ReactSelect
              control={methods.control}
              name="country"
              label="Выберите страну"
              options={countryList}
              onSelectChange={onChangeCountry}
              disabled={!countryList}
            />
            <ReactSelect
              control={methods.control}
              name="currency"
              label="Выберите валюту"
              onSelectChange={onChangeCurrency}
              options={currencyList}
              disabled={!currencyList}
              withoutMargin
            />
          </FormWrapper>
        </>
      ) : (
        <>
          <p>
            Для выбора страны и валюты необходимо
            <br />
            <a onClick={onClick}> войти или зарегистрироваться</a>
          </p>
        </>
      )}

      <button onClick={onClose} className="close">
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg">
          <path
            d="M19.75 12.25L12.25 19.75M12.25 12.25L19.7499 19.75"
            stroke="#8A7DE7"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M31 16C31 23.0711 31 26.6066 28.8033 28.8033C26.6066 31 23.0711 31 16 31C8.92893 31 5.3934 31 3.1967 28.8033C1 26.6066 1 23.0711 1 16C1 8.92893 1 5.3934 3.1967 3.1967C5.3934 1 8.92893 1 16 1C23.0711 1 26.6066 1 28.8033 3.1967C30.2639 4.65731 30.7533 6.70983 30.9173 10"
            stroke="#8A7DE7"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      </button>
    </div>
  )
}
