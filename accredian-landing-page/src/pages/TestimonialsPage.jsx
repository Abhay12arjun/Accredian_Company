import { LuQuote as Quote, LuArrowRight as ArrowRight } from 'react-icons/lu'

const stories = [
    { name: 'Nisha Rao', role: 'HR Director', quote: 'The learning journeys felt practical, focused, and immediately useful for our managers.' },
    { name: 'Rajat Verma', role: 'Transformation Lead', quote: 'We saw better alignment across teams and more confidence in decision-making after the workshops.' },
]

export default function TestimonialsPage() {
    return (
        <section className="testimonial" id="testimonials">
            <div className="quote-box">
                <Quote />
                <blockquote>“Choosing Accredian for the learning and development of our employees was a valuable decision. The value derived from the program is immense, and the support team is always there to help.”</blockquote>
                <div className="person">
                    <div className="person-avatar">SK</div>
                    <div><b>Shashank Kumar</b><span>Learning & Development Leader</span></div>
                </div>
                <div className="quote-nav"><i></i><i className="active"></i><i></i></div>
            </div>
            <div className="testimonial-side">
                <div className="section-kicker">VOICES OF IMPACT</div>
                <h2>When people grow, <em>businesses</em> do too.</h2>
                <p>We are proud to help organisations unlock potential in their most important asset: their people.</p>
                <div className="card-grid">
                    {stories.map((story) => (
                        <article key={story.name} className="info-card">
                            <h3>{story.name}</h3>
                            <p>{story.role}</p>
                            <p>{story.quote}</p>
                        </article>
                    ))}
                </div>
                <a href="#contact">Read customer stories <ArrowRight /></a>
            </div>
        </section>
    )
}
