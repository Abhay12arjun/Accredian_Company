import { Link } from 'react-router-dom'
import { LuArrowRight as ArrowRight, LuChartNoAxesColumn as BarChart3, LuCheck as Check, LuPlay as Play } from 'react-icons/lu'

const highlights = [
    'Executive coaching for fast-moving teams',
    'Custom learning journeys for growth goals',
    'Hands-on enablement with measurable business impact',
]

const pillars = [
    { title: 'Strategy-led design', text: 'We start with business priorities and map learning to real needs.' },
    { title: 'Live facilitation', text: 'Workshops and coaching sessions keep momentum and engagement high.' },
    { title: 'Long-term adoption', text: 'We support behavior change beyond the classroom so impact lasts.' },
]

export default function HomePage() {
    return (
        <>
            <section className="hero" id="home">
                <div className="hero-copy">
                    <div className="eyebrow"><span></span> ENTERPRISE LEARNING SOLUTIONS</div>
                    <h1>Build the capabilities your <em>future</em> needs.</h1>
                    <p>Give your people the skills, confidence, and momentum to make meaningful change today and tomorrow.</p>
                    <div className="hero-actions">
                        <Link className="primary" to="/contact">Explore solutions <ArrowRight /></Link>
                        <button className="video" type="button"><span><Play /></span> See how it works</button>
                    </div>
                    <div className="hero-proof">
                        <div className="avatars"><i></i><i></i><i></i><i></i></div>
                        <p><strong>2,000+</strong> professionals learning with us</p>
                    </div>
                    <div className="hero-highlights">
                        {highlights.map((item) => (
                            <div key={item} className="highlight-pill">{item}</div>
                        ))}
                    </div>
                </div>
                <div className="hero-art">
                    <div className="sun"></div><div className="arch arch-one"></div><div className="arch arch-two"></div>
                    <div className="hero-photo"><img src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1000&q=85" alt="Team collaborating in an office" /></div>
                    <div className="float-card progress"><div className="mini-icon"><BarChart3 /></div><div><b>84%</b><small>Learning completion</small></div></div>
                    <div className="float-card badge"><span><Check /></span><div><b>Outcome-led</b><small>Learning journeys</small></div></div>
                </div>
            </section>

            <section className="page-section">
                <div className="split-heading">
                    <div className="section-kicker">WHY CHOOSE ACCREDIAN</div>
                    <h2>Practical, people-centered growth for ambitious teams.</h2>
                    <p>We blend expert facilitation, modern learning design, and measurable business outcomes into one experience.</p>
                </div>
                <div className="card-grid">
                    {pillars.map((pillar) => (
                        <article key={pillar.title} className="info-card">
                            <h3>{pillar.title}</h3>
                            <p>{pillar.text}</p>
                        </article>
                    ))}
                </div>
                <div className="content-card">
                    <h3>From capability gaps to confident execution</h3>
                    <p>Whether you are preparing leaders for scale or equipping teams with new ways of working, our programs are built to deliver momentum from day one.</p>
                </div>
            </section>
        </>
    )
}
