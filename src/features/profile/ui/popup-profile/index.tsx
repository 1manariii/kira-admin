import { useState } from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import { axiosInstance } from '../../../../shared/api'

import './Popup.scss'

export const ProfilePopup: ({ isOpen, setIsOpen, data }: {
  isOpen: any;
  setIsOpen: any;
  data: any;
}) => React.JSX.Element = ({ isOpen, setIsOpen, data }) => {
  const [errorData, setErrorData] = useState()

  const handlePopupClose = () => {
    setIsOpen(false)
  }

  const subscriptionRequest: (data: any) => Promise<void> = async (data) => {
    await axiosInstance
      .post('/subscription/request/', data)
      .then((answer) => {
        setErrorData(answer.data)
      })
      .catch((error) => {
        setErrorData(error.response.data.detail?.reason)
        console.log(error)
      })
  }

  return (
    <Popup
      className="tariff-popup-base"
      open={isOpen}
      closeOnDocumentClick
      onClose={handlePopupClose}
      contentStyle={{
        borderRadius: '4px',
        background: '#fff',
      }}
      overlayStyle={{
        background: 'rgba(0, 0, 0, 0.5)',
      }}>
      <div>
        <div className="tariff-popup-header">
          <p>Тариф: {data.name}</p>
          <button onClick={handlePopupClose}>&#10006;</button>
        </div>
        <div className="tariff-popup-content">
          <p>
            Захватывающее предложение, от которого невозможно отказаться: оплатите тариф вперед со
            скидкой!
          </p>
          <div className="tariff-popup-content-layers">
            <div className="layer">
              <div className="layer-header">
                <h1>Месяц</h1>
              </div>
              <p>{data.price} ₽</p>
              <button
                onClick={async () => {
                  let getData = {
                    tariff: {
                      id: data.id,
                    },
                    months: 1,
                    price: data.price,
                  }
                  await subscriptionRequest(getData)
                }}>
                Активировать
              </button>
            </div>
            <div className="layer">
              <div className="layer-header">
                <h1>за 3 МЕСЯЦА</h1>
                <p>{data.sales_prices[3].full} ₽</p>
              </div>
              <div>
                <p>{data.sales_prices[3].one} ₽</p>
                <p>МЕСЯЦ</p>
              </div>
              <button
                onClick={async () => {
                  let getData3 = {
                    tariff: {
                      id: data.id,
                    },
                    months: 3,
                    price: data.sales_prices[3].full,
                  }
                  await subscriptionRequest(getData3)
                }}>
                Активировать
              </button>
            </div>
            <div className="layer">
              <div className="layer-header">
                <h1>за 6 МЕСЯЦЕВ</h1>
                <p>{data.sales_prices[6].full} ₽</p>
              </div>
              <div>
                <p>{data.sales_prices[6].one} ₽</p>
                <p>МЕСЯЦ</p>
              </div>
              <button
                onClick={async () => {
                  let getData6 = {
                    tariff: {
                      id: data.id,
                    },
                    months: 6,
                    price: data.sales_prices[6].full,
                  }
                  await subscriptionRequest(getData6)
                }}>
                Активировать
              </button>
            </div>
            <div className="layer">
              <div className="layer-header">
                <h1>за 12 МЕСЯЦЕВ</h1>
                <p>{data.sales_prices[12].full} ₽</p>
              </div>
              <div>
                <p>{data.sales_prices[12].one} ₽</p>
                <p>МЕСЯЦ</p>
              </div>
              <button
                onClick={async () => {
                  let getData12 = {
                    tariff: {
                      id: data.id,
                    },
                    months: 12,
                    price: data.sales_prices[12].full,
                  }
                  await subscriptionRequest(getData12)
                }}>
                Активировать
              </button>
            </div>
          </div>
        </div>
        {errorData && (
          <p
            style={{
              textAlign: 'center',
              marginBottom: '10px',
              fontWeight: '500',
              fontSize: '125%',
              color: '#8A7DE7',
            }}>
            {errorData}
          </p>
        )}
      </div>
    </Popup>
  )
}

export const RequisitesPopup: ({ isOpen, setIsOpen, data }: {
  isOpen: any;
  setIsOpen: any;
  data: any;
}) => React.JSX.Element = ({ isOpen, setIsOpen, data }) => {
  const handlePopupClose = () => {
    setIsOpen(false)
  }

  return (
    <Popup
      className="requisites-popup-base"
      open={isOpen}
      closeOnDocumentClickpup-header
      onClose={handlePopupClose}
      contentStyle={{
        maxWidth: '900px',
        borderRadius: '15px',
        background: '#fff',
      }}
      overlayStyle={{
        background: 'rgba(0, 0, 0, 0.5)',
      }}>
      <div className="partner-page-modal-requisites">
        <div className="requisites-popup-header">
          <h1>Реквизиты</h1>
          <button type="button" onClick={handlePopupClose}>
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

        <div className="requisites-popup-content">
          <div className="requisites-popup-content-stroke">
            <p>Юридический адрес:</p>
            <p>{data?.company_info?.address}</p>
          </div>
          {data?.partner_info?.director && (
            <div className="requisites-popup-content-stroke">
              <p>Директор:</p>
              <p>{data?.partner_info?.director}</p>
            </div>
          )}

          {/* <div className='requisites-popup-content-stroke'>
						<p>Фактический адрес:</p>
						<p>{data?.company?.address}</p>
					</div> */}
          <div className="requisites-popup-content-stroke">
            <p>Полное наименование организации:</p>
            <p>{data?.name}</p>
          </div>
          <div className="requisites-popup-content-stroke">
            <p>ИНН:</p>
            <p>{data?.company_info?.inn}</p>
          </div>
          <div className="requisites-popup-content-stroke">
            <p>Расчётный счёт:</p>
            <p>{data?.company_info?.settlement_bill}</p>
          </div>
          {/* <div className='requisites-popup-content-stroke'>
						<p>КПП:</p>
						<p>064876348</p>
					</div>

					<div className='requisites-popup-content-stroke'>
						<p>Корреспондентский счёт:</p>
						<p>30101234500000000225</p>
					</div>
					<div className='requisites-popup-content-stroke'>
						<p>ОГРН:</p>
						<p>12345678</p>
					</div>
					<div className='requisites-popup-content-stroke'>
						<p>Генеральный директор:</p>
						<p>Алексеев Алексей Николаевич</p>
					</div> */}
          <div className="requisites-popup-content-stroke">
            <p>Email:</p>
            <p>{data?.email}</p>
          </div>
          <div className="requisites-popup-content-stroke">
            <p>Телефон:</p>
            <p>{data?.phone_number}</p>
          </div>
          <div className="requisites-popup-content-stroke">
            <p>Сайт:</p>
            <p>
              <a href={data?.site_url}>{data?.site_url}</a>
            </p>
          </div>
        </div>
      </div>
    </Popup>
  )
}
