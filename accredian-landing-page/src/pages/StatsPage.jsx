import { LuChartNoAxesColumn as BarChart3, LuBriefcaseBusiness as BriefcaseBusiness, LuGraduationCap as GraduationCap, LuSparkles as Sparkles } from 'react-icons/lu'

const metrics = [
    { value: '93%', label: 'Learners apply new skills on the job', icon: <BarChart3 /> },
    { value: '4.8/5', label: 'Average learner experience rating', icon: <Sparkles /> },
    { value: '60+', label: 'Enterprise partners across industries', icon: <BriefcaseBusiness /> },
    { value: '12+', label: 'High-growth capability areas', icon: <GraduationCap /> },
]

export default function StatsPage() {
    return (
        <section className="page-section page-stack" id="stats">
            <div className="section-kicker">MEASURABLE IMPACT</div>
            <div className="split-heading">
                <h2>We turn learning into <em>visible outcomes.</em></h2>
                <p>Every engagement is anchored in business goals, with clear milestones, feedback loops, and adoption metrics.</p>
            </div>
            <div className="stat-grid">
                {metrics.map((item) => (
                    <article key={item.label} className="stat-card">
                        <div className="stat-icon">{item.icon}</div>
                        <strong>{item.value}</strong>
                        <span>{item.label}</span>
                    </article>
                ))}
            </div>
            <div className="card-grid">
                <article className="info-card">
                    <h3>How we measure progress</h3>
                    <p>We review readiness, adoption, and behavior change through milestone check-ins and practical learner evidence.</p>
                </article>
                <article className="info-card">
                    <h3>What leaders get</h3>
                    <p>Dashboards, summaries, and recommendations that make capability growth easy to understand and act on.</p>
                </article>
            </div>
            <div className="content-card">
                <h3>What teams gain</h3>
                <ul>
                    <li>Faster adoption of new tools and behaviours</li>
                    <li>Higher confidence in decision-making and collaboration</li>
                    <li>Clear visibility into capability growth across functions</li>
                </ul>
            </div>
            <div className="content-card">
                <h3>A clear view from launch to adoption</h3>
                <p>Before delivery, we agree on a small set of practical indicators. During the journey, sponsors receive concise updates so they can recognise progress, remove barriers, and reinforce new habits where work happens.</p>
            </div>
        </section>
    )
}
