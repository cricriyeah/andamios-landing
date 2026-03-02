import shared from "./shared.module.css";
import s from "./SobreNosotros.module.css";
import { ShieldIcon, TruckIcon, AwardIcon } from "./Icons";

export default function SobreNosotros({ addRevealRef }) {
    return (
        <section id="nosotros" className={s.section}>
            <div className={shared.container}>
                {/* Header */}
                <div ref={addRevealRef} className={`${shared.reveal} ${s.header}`}>
                    <p className={shared.sectionLabel}>Quiénes Somos</p>
                    <h2 className={`${shared.sectionTitle} ${s.title}`}>Sobre Nosotros</h2>
                </div>

                {/* Content */}
                <div className={s.grid}>
                    <div ref={addRevealRef} className={shared.reveal}>
                        <p className={s.textPrimary}>
                            En <strong>El Rey de los Andamios</strong> somos líderes en la renta de andamios
                            para proyectos de construcción y obra. Ofrecemos equipos certificados que
                            garantizan la seguridad de tu equipo de trabajo y la eficiencia de tu proyecto.
                        </p>
                        <p className={s.textSecondary}>
                            Contamos con un amplio inventario de andamios de diferentes tipos y tamaños,
                            adaptándonos a las necesidades específicas de cada obra. Nuestro compromiso es
                            brindar un servicio puntual, profesional y de la más alta calidad.
                        </p>
                    </div>

                    {/* Value cards */}
                    <div ref={addRevealRef} className={`${shared.reveal} ${s.cards}`}>
                        {[
                            { icon: <ShieldIcon />, title: "Seguridad Garantizada", desc: "Todos nuestros andamios cumplen con las normas de seguridad más estrictas de la industria." },
                            { icon: <TruckIcon />, title: "Entrega y Montaje", desc: "Servicio completo de transporte, armado y desarmado de andamios en tu obra." },
                            { icon: <AwardIcon />, title: "Experiencia Comprobada", desc: "Más de 15 años trabajando con los mejores constructores de la región." },
                        ].map((item, i) => (
                            <div key={i} className={s.card}>
                                <div className={s.cardIcon}>{item.icon}</div>
                                <div>
                                    <h4 className={s.cardTitle}>{item.title}</h4>
                                    <p className={s.cardDesc}>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
