import { LuArrowRight as ArrowRight } from 'react-icons/lu'

export default function HowItWorksPage() {
    return (
        <>
            <section className="approach page-section" id="howItWorks">
                <div className="approach-image">
                    <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=85" alt="Colleagues in a workshop" />
                    <div className="orange-shape"></div>
                </div>
                <div className="approach-copy">
                    <div className="section-kicker light">HOW WE DELIVER RESULTS</div>
                    <h2>Not just learning.<br /><em>Lasting change.</em></h2>
                    <p>A structured, collaborative approach that turns your biggest capability challenges into growth opportunities.</p>
                    <div className="steps">
                        <div><b>01</b><span><strong>Understand your context</strong><small>We uncover the skills and outcomes that will have the greatest impact.</small></span></div>
                        <div><b>02</b><span><strong>Design for your people</strong><small>Every journey is tailored to your teams, goals and culture.</small></span></div>
                        <div><b>03</b><span><strong>Measure what matters</strong><small>Clear data, continual support and outcomes you can see.</small></span></div>
                    </div>
                    <button className="outline" type="button">Our approach <ArrowRight /></button>
                </div>
            </section>

            <section className="page-section">
                <div className="card-grid">
                    <article className="info-card">
                        <h3>Diagnostic depth</h3>
                        <p>We uncover current capability, barriers, and opportunities before shaping any solution.</p>
                    </article>
                    <article className="info-card">
                        <h3>Human-led delivery</h3>
                        <p>Facilitators, mentors, and strategists guide each experience with care and clarity.</p>
                    </article>
                    <article className="info-card">
                        <h3>Outcome focus</h3>
                        <p>Every program is reviewed against adoption and performance goals from the start.</p>
                    </article>
                </div>
            </section>
        </>
    )
}
