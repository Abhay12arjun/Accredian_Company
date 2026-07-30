import { Link } from 'react-router-dom'
import { LuArrowRight as ArrowRight, LuBriefcaseBusiness as BriefcaseBusiness, LuCode as Code2, LuGlobe as Globe2, LuGraduationCap as GraduationCap, LuLayers3 as Layers3, LuSparkles as Sparkles } from 'react-icons/lu'

const programs = [
    { icon: <Sparkles />, name: 'Gen-AI Mastery', text: 'Build practical fluency in the tools reshaping every industry.' },
    { icon: <Layers3 />, name: 'Product & Innovation', text: 'Turn customer insight into repeatable growth.' },
    { icon: <GraduationCap />, name: 'Leadership Elevation', text: 'Grow confident, future-ready leaders at every level.' },
    { icon: <Code2 />, name: 'Tech & Data Insights', text: 'Develop the digital and analytical capabilities that matter.' },
    { icon: <BriefcaseBusiness />, name: 'Operations Excellence', text: 'Create more efficient, resilient ways of working.' },
    { icon: <Globe2 />, name: 'Digital Enterprise', text: 'Lead teams through fast-moving business transformation.' },
]

const flow = [
    'Diagnose critical skills gaps with leaders and teams',
    'Design immersive, high-impact learning journeys',
    'Support adoption with coaching and reinforcement',
]

export default function CatPage() {
    return (
        <section className="page-section page-stack" id="cat">
            <div className="section-kicker">CAPABILITY ACCELERATION TRACK</div>
            <div className="split-heading">
                <h2>Learning that moves <em>business</em> forward.</h2>
                <p>We partner with organisations to identify capability gaps and design learning experiences that have a tangible impact on people and performance.</p>
            </div>
            <div className="program-grid">
                {programs.map((program) => (
                    <article className="program" key={program.name}>
                        <div className="program-icon">{program.icon}</div>
                        <h3>{program.name}</h3>
                        <p>{program.text}</p>
                        <Link to="/contact">Discover more <ArrowRight /></Link>
                    </article>
                ))}
            </div>
            <div className="card-grid">
                {flow.map((step) => (
                    <article key={step} className="info-card">
                        <h3>{step}</h3>
                        <p>Every step is tailored to capability ambition, delivery pace, and the needs of your teams.</p>
                    </article>
                ))}
            </div>
            <div className="content-card">
                <h3>Choose a track, or build your own</h3>
                <p>Start with a focused sprint for one critical skill, combine tracks into an academy, or let us co-create a program around your transformation priorities.</p>
            </div>
        </section>
    )
}
