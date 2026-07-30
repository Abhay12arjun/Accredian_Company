const clientLogos = ['Microsoft', 'Walmart', 'PhonePe', 'Swiggy', 'Airtel', 'upGrad']

const industries = [
    'Technology & SaaS',
    'Consumer brands',
    'Retail & e-commerce',
    'Healthcare & services',
]

export default function ClientsPage() {
    return (
        <section className="page-section page-stack" id="clients">
            <div className="section-kicker">TRUSTED BY AMBITIOUS TEAMS</div>
            <div className="split-heading">
                <h2>Partners that value <em>growth</em> at scale.</h2>
                <p>We collaborate with leaders across industries who need practical capability building that can be rolled out quickly and sustainably.</p>
            </div>
            <div className="logo-wall">
                {clientLogos.map((logo) => (
                    <div key={logo} className="logo-pill">{logo}</div>
                ))}
            </div>
            <div className="card-grid">
                {industries.map((industry) => (
                    <article key={industry} className="info-card">
                        <h3>{industry}</h3>
                        <p>Tailored programs and support for teams navigating rapid change and high expectations.</p>
                    </article>
                ))}
            </div>
            <div className="content-card">
                <h3>Why teams choose us</h3>
                <p>From transformation programs to leadership academies, our work blends strategy, facilitation, and thoughtful measurement into one journey.</p>
            </div>
            <div className="content-card">
                <h3>One partner, aligned to your context</h3>
                <p>We work closely with people leaders, business sponsors, and learners to create experiences that fit your culture, operating rhythm, and ambition for growth.</p>
            </div>
        </section>
    )
}
