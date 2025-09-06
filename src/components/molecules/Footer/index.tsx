import { IconSocialMedia } from "@/components/atoms"
import styles from "./footer.module.css"
import { menus, social_media } from "@/config"
import Link from "next/link"

const Footer = () => {
  return (
    <div className={[styles.wrapper, "px-8 py-4"].join(' ')}>
      <div className="container mx-auto">
        <div className="py-4">
          <div className="grid sm:grid-flow-col">
            <div className="mb-6 sm:mb-0">
              <h2 className="font-semibold text-xl">
                  AnaDev
              </h2>
              <h3 className="mb-5 font-semibold text-2xl">
                  Crafting Web Excellence.
              </h3>
              {
                social_media.map((media, key) => {
                  return (
                    <IconSocialMedia key={key} name={media.icon} link={media.link} />
                  )
                })
              }
            </div>
            <div>
              {
                menus.map((menu, key) => {
                  return (
                    <Link key={key} href={menu.path} className="block hover:text-white transition duration-200 ease-in-out">{menu.name}</Link>
                  )
                })
              }
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Footer