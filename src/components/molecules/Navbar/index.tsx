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

  // Arriving on the homepage with a #hash (e.g. from /portfolios): images keep loading and push the
  // section down after the browser's one-shot scroll. Re-align while the layout settles, and stop as
  // soon as the user scrolls themselves.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (pathname !== "/" || !id) return;
    const align = () => document.getElementById(id)?.scrollIntoView({ behavior: "instant" as ScrollBehavior });
    const observer = new ResizeObserver(align);
    const stop = () => {
      observer.disconnect();
      clearTimeout(timer);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
    const timer = setTimeout(stop, 2500);
    observer.observe(document.body);
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);
    align();
    return stop;
  }, [pathname]);

  // Scroll-spy for the homepage: which menu hash matches the section in view ("" = hero/top).
  const [activeHash, setActiveHash] = useState("");
  useEffect(() => {
    if (pathname !== "/") {
      setActiveHash("");
      return;
    }
    const sectionToMenu: Record<string, string> = { about: "about", skills: "about", portfolio: "portfolio", experience: "experience", contact: "contact" };
    const ids = ["about", "skills", "portfolio", "experience", "contact"];
    const onScroll = () => {
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "contact";
      setActiveHash(sectionToMenu[current] ?? "");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const isActive = (path: string) => {
    if (path.includes("#")) return pathname === "/" && activeHash === path.split("#")[1];
    if (path === "/") return pathname === "/" && activeHash === "";
    if (path === "/portfolios" && pathname === "/" && activeHash === "portfolio") return true;
    return pathname === path || pathname.startsWith(path + "/");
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
                <Link key={index} className={["px-2 tx-primary hover:text-white", styles.bgButton, (isActive(menu.path) ? styles.menuActive : '')].join(' ')} href={menu.path}> {menu.name} </Link>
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
                    (isActive(menu.path) ? styles.menuActive : '')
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
