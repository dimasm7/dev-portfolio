import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { CSSProperties, FunctionComponent, useState } from "react";

interface IFaIconTech {
    name: IconProp
}

const FaIconTech:FunctionComponent<IFaIconTech> = ({name}) => {
    const [isHovered, setIsHovered] = useState(false);
    const handleHover = () => {
        setTimeout(() => {
            setIsHovered(false)
        }, 300);
    }
    return(
        <FontAwesomeIcon 
            icon={name} 
            size="3x" 
            className="mr-9" 
            bounce={isHovered ? true : undefined}
            fade={!isHovered ? true : undefined}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={handleHover}
            style={{
                '--fa-bounce-start-scale-x': '1',
                '--fa-bounce-start-scale-y:': '1',
                '--fa-bounce-jump-scale-x:': '1',
                '--fa-bounce-jump-scale-y': '1',
                '--fa-bounce-land-scale-x': '1',
                '--fa-bounce-land-scale-y': '1',
              } as CSSProperties}
        />
    )
}

export default FaIconTech;