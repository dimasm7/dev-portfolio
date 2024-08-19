import { FunctionComponent, ReactNode } from "react"
import Navbar from "../Navbar"

interface LayoutProps {
    children: ReactNode;
  }

const Layout: FunctionComponent<LayoutProps> = ({children}) => {
    return(
        <>
            <Navbar />
            <main>{children}</main>
        </>
    )
}

export default Layout