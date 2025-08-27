import { Button } from 'shared/ui/form/button';
import './ClientRegistration.scss'
import { useForm } from 'react-hook-form';
import { Input } from 'shared/ui/form/input';

const ClientRegistration = () => {
    const { control } = useForm()
    return (
        <div className='client-registration__wrapper'>
            <div className='client-registration__body'>
                <div className='client-registration__header'>
                    <h3 className='client-registration__title'>Зарегистрируйте нового клиента</h3>
                    <span className='client-registration__subtitle'>и получайте 25% с каждого его платежа</span>
                </div>
                <div className='client-registration__inputs'>
                    <Input control={control} name="name" label='Имя и фамилия' />
                    <Input control={control} name="brand" label='Компания' />
                    <Input control={control} name="email" label='Email' />
                    <Input control={control} name="phone" label='Телефон' />
                    <Input control={control} name="comment" label='Напишите пожелания клиенту' textArea />
                </div>
                <Button>Зарегистрировать</Button>
            </div>
        </div>
    )
}

export default ClientRegistration;