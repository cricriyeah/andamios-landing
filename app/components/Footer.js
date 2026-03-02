import Image from "next/image";
import shared from "./shared.module.css";
import s from "./Footer.module.css";

const navLinks = [
    { label: "Inicio", href: "#hero" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Contacto", href: "#contacto" },
];

export default function Footer() {
    return (
        <footer className={s.footer}>
            <div className={`${shared.container} ${s.inner}`}>
                <div className={s.brand}>
                    <Image src="/logo.png" alt="El Rey del Andamio" width={80} height={28} className={s.logoImg} />
                    <span className={s.copyright}>
                        © {new Date().getFullYear()} El Rey de los Andamios
                    </span>
                </div>
                <div className={s.links}>
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} className={s.link}>
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
}
