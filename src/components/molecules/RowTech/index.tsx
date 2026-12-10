import { FaIconTech } from "@/components/atoms"
import { list_tech } from "@/config"
import styles from "./row-tech.module.css"
import Marquee from "react-fast-marquee"

const RowTech = () => {
    const tech = list_tech;
    return (
        <Marquee gradient gradientColor="#ffffff" gradientWidth={80} pauseOnHover>
            <div className={styles.wrapperIcon}>
                {
                    tech.map((name, index) => {
                        return (
                            <FaIconTech key={index} name={name} />
                        )
                    })
                }
            </div>
        </Marquee>
    )
}

export default RowTech
