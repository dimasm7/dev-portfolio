import Image from "next/image"
import styles from "./banner.module.css"
const Banner = () => {
    return (
        <div className="shadow-md">
            <div className="container mx-auto">
                <div className={["grid grid-flow-row lg:grid-flow-col p-4 pb-0", styles.screen].join(' ')}>
                    <div className="flex items-end lg:items-center">
                        <div className="text-center lg:text-left w-full">
                            <h1 className={styles.title}>I&apos;m Dimas Maulana</h1>
                            <p>Web Developer From Jakarta. I&apos;m enthusiast of Javascript</p>
                        </div>
                    </div>
                    <div className="flex items-end pt-12">
                        <Image src="/dummy/profile-fix.png" className="w-full" width={500} height={500} alt="Profile" />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Banner