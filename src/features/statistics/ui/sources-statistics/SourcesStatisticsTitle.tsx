import FirstModal from "features/profile/ui/source-static-modal/FirstModal";
import { FC, useState } from "react"
import { Button } from "shared/ui/form/button"

interface IProps {
    onClick: () => void;
}

const SourcesStatisticsTitle: FC<IProps> = ({onClick}) => {
    const [isShow, setIsShow] = useState(false)
    return (
        <div className="sources-statistics-title">
            <div className="sources-statistics-title-text">
                <h3>Ваш каталог</h3>
                <p>
                    Чтобы ваше предложение стало доступно, следуйте{' '}
                    <a href="#" onClick={()=>setIsShow(true)}>
                        инструкции
                    </a>
                    .
                </p>
            </div>
            <div className="sources-statistics-title-btn">
                <Button onClick={() => onClick()}>Загрузить товары</Button>
            </div>
            <FirstModal show={isShow} setShow={() => setIsShow(false)} defaultStep={9} />
        </div>
    )
}

export default SourcesStatisticsTitle