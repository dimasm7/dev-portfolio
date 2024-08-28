import { FunctionComponent, ReactNode } from "react"
import Navbar from "../Navbar"
import styles from "./layout.module.css"

interface LayoutProps {
    children: ReactNode;
  }

const Layout: FunctionComponent<LayoutProps> = ({children}) => {
    return(
        <>
            <Navbar />
            <main className={styles.wrapperContent} >{children}</main>
        </>
    )
}

export default Layout