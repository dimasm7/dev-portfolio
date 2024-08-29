import Image from "next/image"
import styles from "./banner.module.css"
const Banner = () => {
    return (
        <>
            <div className="container mx-auto">
                <div className={["flex flex-col justify-around md:grid grid-cols-2 h-screen p-4", styles.screen].join(' ')}>
                    <div className="flex items-center">
                        <div>
                            <h1 className={styles.title}>I&apos;m Dimas Maulana</h1>
                            <p>Web Developer From Jakarta. I&apos;m enthusiast of Javascript</p>
                        </div>
                    </div>
                    <div className="flex items-center">
                        <Image src="/dummy/laptop.png" className="w-full" width={500} height={500} alt="Profile" />
                    </div>
                </div>
            </div>
        </>
    )
}

export default Banner