import shared from "./shared.module.css";
import s from "./Contacto.module.css";
import { PhoneIcon, MailIcon, MapPinIcon, FacebookIcon, InstagramIcon, WhatsAppIcon, YouTubeIcon } from "./Icons";

export default function Contacto({ addRevealRef }) {
    return (
        <section id="contacto" className={s.section}>
            <div className={shared.container}>
                {/* Header */}
                <div ref={addRevealRef} className={`${shared.reveal} ${s.header}`}>
                    <p className={shared.sectionLabel}>Contáctanos</p>
                    <h2 className={`${shared.sectionTitle} ${s.title}`}>¿Listo para tu proyecto?</h2>
                    <p className={s.subtitle}>
                        Ponte en contacto con nosotros y obtén una cotización personalizada para tu obra.
                    </p>
                </div>

                {/* Contact cards */}
                <div ref={addRevealRef} className={`${shared.reveal} ${s.cardsGrid}`}>
                    {[
                        { icon: <PhoneIcon />, title: "Teléfono", info: "+52 (614) 123-4567", href: "tel:+526141234567" },
                        { icon: <MailIcon />, title: "Correo", info: "contacto@elreydelosandamios.com", href: "mailto:contacto@elreydelosandamios.com" },
                        { icon: <MapPinIcon />, title: "Ubicación", info: "Los Cabos, BCS, México", href: null },
                    ].map((card, i) => (
                        <div key={i} className={s.card}>
                            <div className={s.cardIcon}>{card.icon}</div>
                            <h4 className={s.cardTitle}>{card.title}</h4>
                            {card.href ? (
                                <a href={card.href} className={s.cardLink}>{card.info}</a>
                            ) : (
                                <p className={s.cardInfo}>{card.info}</p>
                            )}
                        </div>
                    ))}
                </div>

                {/* Social */}
                <div ref={addRevealRef} className={`${shared.reveal} ${s.social}`}>
                    <p className={s.socialLabel}>Síguenos en redes sociales</p>
                    <div className={s.socialIcons}>
                        {[
                            { icon: <FacebookIcon />, href: "https://facebook.com", label: "Facebook" },
                            { icon: <InstagramIcon />, href: "https://instagram.com", label: "Instagram" },
                            { icon: <WhatsAppIcon />, href: "https://wa.me/526141234567", label: "WhatsApp" },
                            { icon: <YouTubeIcon />, href: "https://youtube.com", label: "YouTube" },
                        ].map((social) => (
                            <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className={s.socialLink}>
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
