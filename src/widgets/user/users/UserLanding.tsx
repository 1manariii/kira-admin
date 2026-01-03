import './UserLanding.scss';
import { FC, useState, useEffect } from 'react';
import { Button } from 'shared/ui/form/button';
import AddSquareIcon from 'assets/AddSquareIcon';
import { Input } from 'shared/ui/form/input';
import { useForm } from 'react-hook-form';
import SearchIcon from 'features/profile/ui/source-static-modal/components/icons/SearchIcon';
import { UsersTable } from './slices';
import AdminService from 'shared/services/admin.service';

interface Company {
    id: number;
    inn: string;
    name: string;
    created_at: string;
}

interface User {
    id: number;
    email: string;
    sub_start_at: string | null;
    sub_end_at: string | null;
    company: Company | null;
}

interface ApiResponse {
    count: number;
    results: User[];
    num_pages: number;
}

interface IProps { }

const UsersLanding: FC<IProps> = () => {
    const { control } = useForm();
    const [usersData, setUsersData] = useState<User[]>([]);

    useEffect(() => {
        AdminService.getAllUsers({}).then(res=>{
            setUsersData(res.results as User[])
        }).catch(err=>{
            console.log(err)
        })
        // Мокируем асинхронный вызов API
        // const mockApiResponse: ApiResponse = {
        //     "count": 30,
        //     "results": [
        //         {
        //             "id": 64,
        //             "email": "123@1s23.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 63,
        //             "email": "test@mail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 62,
        //             "email": "sangishievtest777@gmail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 61,
        //             "email": "sangishievtest123@gmail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 60,
        //             "email": "test_test_test@gmail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 59,
        //             "email": "dim.avvakumov@yandex.ru",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 58,
        //             "email": "misha.avanesov03@gmail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 56,
        //             "email": "sangishievt9332901@gmail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 57,
        //             "email": "sangishievt93329sss01@gmail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 55,
        //             "email": "musheeg@yandex.ru",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": {
        //                 "id": 9,
        //                 "inn": "2312319766",
        //                 "name": "ООО \"МЭДЖИК\"",
        //                 "created_at": "2025-10-08T09:34:46.598628"
        //             }
        //         },
        //         {
        //             "id": 54,
        //             "email": "sangishievssssssssss@gmail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 52,
        //             "email": "supplier@example.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 51,
        //             "email": "individual@example.com",
        //             "sub_start_at": "2025-09-30T18:27:11.202876",
        //             "sub_end_at": "2025-12-29T18:27:11.202876",
        //             "company": null
        //         },
        //         {
        //             "id": 50,
        //             "email": "corporate@example.com",
        //             "sub_start_at": "2025-09-30T18:24:13.684395",
        //             "sub_end_at": "2026-09-25T18:24:13.684395",
        //             "company": null
        //         },
        //         {
        //             "id": 47,
        //             "email": "ssssssssssssssss@gmail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 46,
        //             "email": "sangishievsssst@gmail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 45,
        //             "email": "sangishiev.tangatar@mail.ru",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 44,
        //             "email": "ssdsad@gmail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 42,
        //             "email": "ksred0121@yandex.ru",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 39,
        //             "email": "sangishievt@gmail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 22,
        //             "email": "avvakumovdmitrij69@gmail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 17,
        //             "email": "niki.klesh@yandex.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 16,
        //             "email": "yekora9019@pricegh.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 11,
        //             "email": "bevese1462@pricegh.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": {
        //                 "id": 4,
        //                 "inn": "7702423465",
        //                 "name": "ООО \"ЛАКОСТ\"",
        //                 "created_at": "2025-05-22T13:16:04.380963"
        //             }
        //         },
        //         {
        //             "id": 9,
        //             "email": "klesch212002@gmail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": null
        //         },
        //         {
        //             "id": 8,
        //             "email": "lotovi8703@pricegh.com",
        //             "sub_start_at": "2025-06-02T12:03:46.637646",
        //             "sub_end_at": "2026-06-02T12:03:46.637646",
        //             "company": {
        //                 "id": 3,
        //                 "inn": "7727386818",
        //                 "name": "ООО \"ПИКСМУВ\"",
        //                 "created_at": "2025-05-22T08:51:51.857572"
        //             }
        //         },
        //         {
        //             "id": 7,
        //             "email": "domovoidie@gmail.com",
        //             "sub_start_at": "2025-05-19T11:54:07",
        //             "sub_end_at": "2026-05-19T11:54:07",
        //             "company": {
        //                 "id": 2,
        //                 "inn": "1",
        //                 "name": "Prices",
        //                 "created_at": "2025-04-25T19:52:53.212211"
        //             }
        //         },
        //         {
        //             "id": 4,
        //             "email": "deemoonn@gmail.com",
        //             "sub_start_at": null,
        //             "sub_end_at": null,
        //             "company": {
        //                 "id": 1,
        //                 "inn": "2342342342",
        //                 "name": "вапва",
        //                 "created_at": "2025-04-24T17:57:02.327655"
        //             }
        //         },
        //         {
        //             "id": 1,
        //             "email": "ksred0121@gmail.com",
        //             "sub_start_at": "2025-05-23T14:06:18",
        //             "sub_end_at": "2026-05-23T14:06:19",
        //             "company": {
        //                 "id": 7,
        //                 "inn": "404040404013",
        //                 "name": "ООО \"МАК\"",
        //                 "created_at": "2025-07-23T11:59:39.065315"
        //             }
        //         },
        //         {
        //             "id": 2,
        //             "email": "123@123.com",
        //             "sub_start_at": "2025-05-19T11:54:07",
        //             "sub_end_at": "2026-05-19T11:54:07",
        //             "company": {
        //                 "id": 2,
        //                 "inn": "1",
        //                 "name": "Prices",
        //                 "created_at": "2025-04-25T19:52:53.212211"
        //             }
        //         }
        //     ],
        //     "num_pages": 1
        // };

        // setTimeout(() => {
        //     setUsersData(mockApiResponse.results);
        // }, 500);
    }, []);

    return (
        <div className="user-landing__wrapper">
            <div className="user-landing__body">
                <div className='user-landing__header'>
                    <span className='user-landing__header-title'>
                        Выберите пользователь для изменения
                    </span>

                    <Button className='user-landing__header-btn' to='./add'>Добавить пользователя <AddSquareIcon width={25} height={25} /></Button>
                </div>
                <div className='user-landing__search'>
                    <div className='user-landing__search-wrapper'>
                        <Input control={control} name='search' startIcon={<SearchIcon />} />
                        <Button>Поиск</Button>
                    </div>
                </div>

                <div className='user-landing__list'>
                    <UsersTable data={usersData} />
                </div>

            </div>
        </div>
    )
}

export default UsersLanding;