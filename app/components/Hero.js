import Image from "next/image";
import shared from "./shared.module.css";
import s from "./Hero.module.css";

export default function Hero() {
    return (
        <section id="hero" className={s.hero}>
            <Image src="/andamios.jpg" alt="Andamios de construcción" fill className="object-cover" priority quality={90} />
            <div className={s.overlay} />

            <div className={`${shared.container} ${s.content}`}>
                <div className={s.contentInner}>
                    <p className={s.badge}>Servicio Profesional</p>

                    <h1 className={s.title}>
                        Andamios de calidad para tu proyecto
                    </h1>

                    <p className={s.subtitle}>
                        Renta de andamios seguros y confiables para construcción y obra. Más de 15 años de experiencia.
                    </p>

                    <div className={s.ctas}>
                        <a href="#contacto" className={s.btnPrimary}>
                            Solicitar Cotización
                        </a>
                        <a href="#nosotros" className={s.btnSecondary}>
                            Conocer Más
                        </a>
                    </div>

                    <div className={s.stats}>
                        {[
                            { num: "15+", label: "Años" },
                            { num: "500+", label: "Proyectos" },
                            { num: "100%", label: "Satisfacción" },
                        ].map((stat) => (
                            <div key={stat.label}>
                                <div className={s.statNum}>{stat.num}</div>
                                <div className={s.statLabel}>{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
