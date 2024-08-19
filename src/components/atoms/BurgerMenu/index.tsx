import { FunctionComponent, useState } from "react";
import styles from "./burger-menu.module.css"

interface IBurgerMenu{
    status: (data: boolean) => void;
}

const BurgerMenu: FunctionComponent<IBurgerMenu> = ({status}) => {
    const [isOpen, setIsOpen] = useState(false);
    const handleStatus = () => {
        if(!isOpen) document.body.classList.add("overflow-hidden");
        else document.body.classList.remove("overflow-hidden");
        
        status(!isOpen)
        setIsOpen(!isOpen); 
    }

    return(
        <button onClick={handleStatus} className="text-gray-300 focus:outline-none">
            <div className={[styles.burgerMenu, (isOpen? styles.burgerMenuActive : '')].join(' ')}>
              <div></div>
              <div></div>
              <div></div>
            </div>
        </button>
    )
}

export default BurgerMenu