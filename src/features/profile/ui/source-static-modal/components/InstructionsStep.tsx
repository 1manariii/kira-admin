import { FC } from "react";
import FirstIcon from "./icons/FirstIcon";
import SecondIcon from "./icons/SecondIcon";
import ThirdIcon from "./icons/ThirdIcon";

interface IProps {

}

const InstructionsStep: FC<IProps> = () => {
    return (
        <div className="modal__second-wrapper">
            <div className="modal__second-body">
                <div className="instructions__list">
                    <div className="instructions__item">
                        <FirstIcon />
                        <span>
                            Выберите удобный способ загрузки
                        </span>
                    </div>
                    <div className="instructions__item">
                        <SecondIcon />
                        <span>
                            Прайс лист не должен содержать картинки, гифки и другие форматы изображений
                        </span>
                    </div>
                    <div className="instructions__item">
                        <ThirdIcon />
                        <span>
                            После загрузки прайс-листа список товаров появится в течение 6 часов
                        </span>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default InstructionsStep;