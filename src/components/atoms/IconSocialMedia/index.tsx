import { IconProp } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { FunctionComponent, useState } from "react";

interface IIconSocialMedia {
    name: IconProp,
    link: string
}

const IconSocialMedia:FunctionComponent<IIconSocialMedia> = ({name, link}) => {
    const [isHovered, setIsHovered] = useState(false);
    const handleHover = () => {
        setTimeout(() => {
            setIsHovered(false)
        }, 300);
    }
    return(
        <Link href={link} target="_blank">
            <FontAwesomeIcon 
                icon={name} 
                size="1x" 
                className="mr-2" 
                bounce={isHovered ? true : undefined}
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={handleHover}
            />
        </Link>
    )
}

export default IconSocialMedia;