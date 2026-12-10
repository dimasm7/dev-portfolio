import Link from 'next/link';
import styles from './navbar.module.css'
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { BurgerMenu } from '@/components/atoms';
import { menus } from '@/config';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const handleStatusMenuBurger = (status:boolean) => {
    setIsOpen(status);
  }

  useEffect(() => {
    setIsOpen(false);
    document.body.classList.remove("overflow-hidden");
  }, [pathname]);

  const closeMenu = () => {
    setIsOpen(false);
    document.body.classList.remove("overflow-hidden");
  }

  return (
    <nav className="px-8 py-4 bg-white shadow-md fixed w-full left-0 top-0 z-40">
      <div className="container mx-auto flex items-center justify-between">
        <div className="text-lg font-semibold tx-primary">
          <Link href="/">
            Dimas<span className="text-[#FF2E89]">.dev</span>
          </Link>
        </div>
        <div className="hidden md:flex space-x-4">
          {
            menus.map((menu, index) => {
              return (
                <Link key={index} className={["px-2 tx-primary hover:text-white", styles.bgButton, (pathname == menu.path ? styles.menuActive : '')].join(' ')} href={menu.path}> {menu.name} </Link>
              )
            })
          }
        </div>
        <div className="md:hidden">
          <BurgerMenu status={handleStatusMenuBurger} update={isOpen}/>
        </div>
      </div>

      {/* Mobile Menu */}
        <div className={["md:hidden", styles.wrapperMenuMobile, (isOpen ? styles.menuMobileShow : '' )].join(' ')}>
          {
            menus.map((menu, index) => {
              return (
                <Link
                  key={index}
                  onClick={closeMenu}
                  className={[
                    "block px-2 py-1 mb-3 tx-primary hover:text-white",
                    styles.bgButton,
                    (pathname == menu.path ? styles.menuActive : '')
                  ].join(' ')}
                  href={menu.path}
                > {menu.name} </Link>
              )
            })
          }
        </div>
    </nav>
  );
}

export default Navbar
