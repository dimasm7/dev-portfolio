import { FunctionComponent, ReactNode } from "react"
import Navbar from "../Navbar"
import styles from "./layout.module.css"
import Footer from "../Footer";

interface LayoutProps {
    children: ReactNode;
  }

const Layout: FunctionComponent<LayoutProps> = ({children}) => {
    return(
        <>
            <Navbar />
            <main className={styles.wrapperContent} >{children}</main>
            <Footer />
        </>
    )
}

export default Layout