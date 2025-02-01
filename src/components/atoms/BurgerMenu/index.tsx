import { FunctionComponent, useEffect, useState } from "react";
import styles from "./burger-menu.module.css"

interface IBurgerMenu{
    status: (data: boolean) => void;
    update: boolean;
}

const BurgerMenu: FunctionComponent<IBurgerMenu> = ({status, update}) => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => { //handle change icon aksi dari luar (bukan klik btn)
        setIsOpen(update);
    }, [update]);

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