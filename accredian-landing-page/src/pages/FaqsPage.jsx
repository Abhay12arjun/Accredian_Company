export default function FaqsPage() {
    return (
        <section className="faq section" id="faqs">
            <div className="section-kicker">FREQUENTLY ASKED QUESTIONS</div>
            <div className="split-heading">
                <h2>Everything you need to <em>know.</em></h2>
                <p>Our team will help you create a learning journey that suits your people, priorities, and pace.</p>
            </div>
            <div className="faq-list">
                <details open>
                    <summary>How do we get started with Accredian? <span>+</span></summary>
                    <p>Tell us about your team and goals. We start with a capability conversation, then recommend the right program or design a tailored learning journey.</p>
                </details>
                <details>
                    <summary>Can programs be customised for our organisation? <span>+</span></summary>
                    <p>Yes. Our enterprise programs are designed around your business context, learners, and desired outcomes.</p>
                </details>
                <details>
                    <summary>Which capabilities can Accredian support? <span>+</span></summary>
                    <p>We cover leadership, product, data, technology, AI, finance, operations, and digital transformation.</p>
                </details>
                <details>
                    <summary>How is learning impact measured? <span>+</span></summary>
                    <p>We track engagement, skill progression, and on-the-job application against agreed business outcomes.</p>
                </details>
                <details>
                    <summary>Who are the programs designed for? <span>+</span></summary>
                    <p>We support emerging managers, experienced leaders, specialist teams, and cross-functional cohorts. Each experience is matched to the learners’ roles and starting point.</p>
                </details>
                <details>
                    <summary>Can learning be delivered virtually or in person? <span>+</span></summary>
                    <p>Yes. We design in-person, live virtual, and blended journeys, selecting the format that best supports your teams and the outcomes you need.</p>
                </details>
            </div>
            <div className="content-card">
                <h3>Need a tailored answer?</h3>
                <p>Share your team’s goals and we will recommend the most effective learning format, from workshops to long-running capability journeys.</p>
            </div>
        </section>
    )
}
