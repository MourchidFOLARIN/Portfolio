import CtaBlock from '../components/home/CtaBlock.jsx'
import Card from '../components/ui/Card.jsx'
import PageHeader from '../components/ui/PageHeader.jsx'
import { RevealGroup, revealItem } from '../components/ui/Reveal.jsx'
import { SectionHead } from '../components/ui/Section.jsx'
import { awards, certifications } from '../data/awards.js'

export default function Awards() {
    return (
        <>
            <PageHeader
                path="distinctions"
                title={
                    <>
                        Compétitions <span className="accent">&amp; distinctions</span>.
                    </>
                }
                lead="Hackathons et CTF : transformer une idée en solution sous contrainte de temps, en équipe, face à un jury ou à un scoreboard."
                emblem={{ icon: 'trophy', chips: ['9 compétitions', '4 podiums', '8 certifications'] }}
            />

            <section className="section section--flush-top" aria-label="Palmarès">
                <div className="container">
                    <RevealGroup className="awards">
                        {awards.map((award) => (
                            <Card key={award.id} variants={revealItem} className="award">
                                <div className="award__side">
                                    <span className={`place place--${award.tone}`}>{award.place}</span>
                                    <span className="award__year">{award.year}</span>
                                </div>
                                <div>
                                    <h2 className="award__title">{award.name}</h2>
                                    <p className="award__project">Projet : {award.project}</p>
                                    <p>{award.text}</p>
                                    <p className="award__team">
                                        {award.team[0]} : {award.team[1]}
                                    </p>
                                </div>
                            </Card>
                        ))}
                    </RevealGroup>
                </div>
            </section>

            <section className="section section--flush-top" aria-labelledby="certifications-title">
                <div className="container">
                    <SectionHead
                        num="02"
                        kicker="Certifications"
                        id="certifications-title"
                        title={
                            <>
                                Huit <span className="accent">certifications</span>.
                            </>
                        }
                        aside="CTF, réseaux, data et fondamentaux de l'IA : les attestations obtenues en 2026."
                    />
                    <RevealGroup className="grid-2 certs">
                        {certifications.map((cert) => (
                            <Card key={cert.id} variants={revealItem} className="cert">
                                <p className="cert__date">{cert.date}</p>
                                <h3 className="cert__title">{cert.title}</h3>
                                <p className="cert__issuer">{cert.issuer}</p>
                            </Card>
                        ))}
                    </RevealGroup>
                </div>
            </section>

            <CtaBlock secondary={{ to: '/projets', label: 'Voir mes projets' }} />
        </>
    )
}
