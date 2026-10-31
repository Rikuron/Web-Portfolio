import { IconType } from "react-icons"
import { FaGithub, FaLinkedin, FaFacebook, FaDiscord, FaInstagram } from "react-icons/fa"

export const resumeHref = "/Eugenio, Crislane Josh B. - RESUME.pdf"

export type SocMed = {
  name: string
  logo: IconType
  href?: string
  username?: string
  hoverColor: string
}

export const socialMedia: SocMed[] = [
  {
    name: "LinkedIn",
    logo: FaLinkedin,
    href: "https://www.linkedin.com/in/josh-eugenio-43148332b/",
    hoverColor: "group-hover:text-[#0077b5]"
  },
  {
    name: "GitHub", 
    logo: FaGithub,
    href: "https://github.com/Rikuron",
    hoverColor: "group-hover:text-fg"
  },
  {
    name: "Facebook",
    logo: FaFacebook,
    href: "https://www.facebook.com/crislanejosh.eugenio", 
    hoverColor: "group-hover:text-[#1877f2]"
  },
  {
    name: "Discord",
    logo: FaDiscord,
    username: "rikur0n",
    hoverColor: "group-hover:text-[#5865F2]"
  },
  {
    name: "Instagram",
    logo: FaInstagram,
    href: "https://www.instagram.com/sh00.py/",
    hoverColor: "group-hover:text-[#E1306C]"
  }
]