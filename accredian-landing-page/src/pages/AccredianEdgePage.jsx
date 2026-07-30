import { LuArrowRight as ArrowRight, LuBrainCircuit as BrainCircuit, LuCompass as Compass, LuRocket as Rocket } from 'react-icons/lu'

const pillars = [
    { icon: <BrainCircuit />, title: 'Learning by design', text: 'Programs are built around real work challenges, not abstract theory.' },
    { icon: <Compass />, title: 'Adaptive support', text: 'Mentoring, feedback, and facilitation keep momentum strong.' },
    { icon: <Rocket />, title: 'Business-ready outcomes', text: 'Every journey focuses on practical application and measurable growth.' },
]

export default function AccredianEdgePage() {
    return (
        <section className="page-section page-stack" id="accredianEdge">
            <div className="section-kicker">THE ACCREDIAN EDGE</div>
            <div className="split-heading">
                <h2>Make talent your greatest <em>advantage.</em></h2>
                <p>Learning works better when it is immediately useful. That is why every Accredian program is built around real business challenges.</p>
            </div>
            <div className="stat-grid">
                {pillars.map((pillar) => (
                    <article key={pillar.title} className="stat-card">
                        <div className="stat-icon">{pillar.icon}</div>
                        <h3>{pillar.title}</h3>
                        <p>{pillar.text}</p>
                    </article>
                ))}
            </div>
            <div className="card-grid">
                <article className="info-card">
                    <h3>Built for leaders who want momentum</h3>
                    <p>Whether you are scaling a new capability or transforming an existing function, our team brings clarity, delivery muscle, and strategic perspective to make it stick.</p>
                </article>
                <article className="info-card">
                    <h3>What this means in practice</h3>
                    <p>We blend strategy, enablement, and coaching so the learning becomes visible in daily work and team habits.</p>
                </article>
            </div>
            <div className="content-card">
                <h3>Ready to begin?</h3>
                <p>Tell us where the pressure points are and we will shape a solution that creates the right energy, focus, and results.</p>
                <a href="/contact">Start the conversation <ArrowRight /></a>
            </div>
            <div className="content-card">
                <h3>Designed to continue after the session</h3>
                <p>Practice prompts, manager guides, peer conversations, and simple progress check-ins help learners carry new ideas back into the work that matters most.</p>
            </div>
        </section>
    )
}
