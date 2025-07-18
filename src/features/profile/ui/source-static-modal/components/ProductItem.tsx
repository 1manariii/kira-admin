import ProductIcon from "./icons/ProductIcon";
import './product.scss';
interface ProductProps {
    title: string;
    description?: string;
    large?: boolean
    fullWidth?: boolean
    nextStep: (value:number) => void
}

export default function ProductItem({ title, description, large, fullWidth, nextStep }: ProductProps) {
    
    const onClickNextStep = (value:string) => {
        switch(value) {
            case 'Вручную':
                nextStep(2)
                break;
            case 'Шаблоном Excel': 
                nextStep(3)
                break;
            case 'Рассылка на email':
                nextStep(5)
                break;
            case 'Загрузка через API':
                nextStep(4)
                break;
            case 'Ссылка на yml-файл':
                nextStep(6)
                break;
            default:
                nextStep(1)
                break
        }        
    }
    return (
        <article onClick={()=>onClickNextStep(title)} className={`modal__product ${large ? 'modal__product--large' : ''} ${fullWidth ? 'modal__product--full' : ''}`}>
            <div className="modal__product-head">
                <div className="modal__product-head__wrapper">
                    <h3 className="modal__product-title">
                        {title}
                    </h3>
                    <ProductIcon />
                </div>
                {description ? <p className="modal__product-description">
                    {description}
                </p> : null}
            </div>
        </article>
    )
}