"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import shared from "./shared.module.css";
import s from "./Navbar.module.css";
import { MenuIcon, CloseIcon } from "./Icons";

const navLinks = [
    { label: "Inicio", href: "#hero" },
    { label: "Nosotros", href: "#nosotros" },
    { label: "Contacto", href: "#contacto" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenu, setMobileMenu] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <nav className={`${s.nav} ${scrolled ? s.navScrolled : ""}`}>
            <div className={`${shared.container} ${s.inner}`}>
                <a href="#hero" className={s.logo}>
                    <Image src="/logo.png" alt="El Rey del Andamio" width={130} height={46} className={s.logoImg} />
                </a>

                <div className={s.desktopLinks}>
                    {navLinks.map((link) => (
                        <a key={link.href} href={link.href} className={s.navLink}>
                            {link.label}
                        </a>
                    ))}
                    <a href="#contacto" className={s.ctaBtn}>
                        Cotizar
                    </a>
                </div>

                <button className={s.mobileToggle} onClick={() => setMobileMenu(!mobileMenu)} aria-label="Menú">
                    {mobileMenu ? <CloseIcon /> : <MenuIcon />}
                </button>
            </div>

            {mobileMenu && (
                <div className={s.mobileMenu}>
                    <div className={s.mobileMenuInner}>
                        {navLinks.map((link) => (
                            <a key={link.href} href={link.href} onClick={() => setMobileMenu(false)} className={s.mobileLink}>
                                {link.label}
                            </a>
                        ))}
                        <a href="#contacto" onClick={() => setMobileMenu(false)} className={s.mobileCta}>
                            Cotizar
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}
