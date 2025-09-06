import { useParams } from "next/navigation";
import { portfolio_details } from "@/config";
import Image from "next/image";
import Link from "next/link";
import styles from './details.module.css';

const Portfolio = () => {
    const params = useParams();
    const portfolio = portfolio_details.find(item => item.slug === params?.slug);

    return (
        <div className="px-8 py-4">
            <div className="container mx-auto">
                <div className="grid grid-cols-2 gap-6 py-[100px]">
                    {portfolio ? (
                        <div className="flex justify-center">
                            <Image src={portfolio.img_src} width={500} height={400} alt={portfolio.slug} />
                        </div>
                    ) : (
                        <p className="text-red-500">Portfolio tidak ditemukan</p>
                    )}
                    <div>
                        <p className="text-justify mb-8">
                            {portfolio?.description}
                        </p>
                        <Link href={portfolio?.url ?? '#'} className={styles.btn}>Preview</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Portfolio