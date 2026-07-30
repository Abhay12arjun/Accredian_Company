import { useState } from 'react'
import { LuArrowRight as ArrowRight } from 'react-icons/lu'

export default function ContactPage() {
    const [sent, setSent] = useState(false)

    return (
        <section className="contact" id="contact">
            <div>
                <div className="section-kicker light">LET'S GET STARTED</div>
                <h2>Ready to grow what’s <em>possible?</em></h2>
                <p>Tell us what your team wants to achieve. We’ll help you find the right learning solution.</p>
                <div className="card-grid">
                    <article className="info-card">
                        <h3>Let’s talk</h3>
                        <p>Share your ambition, delivery challenges, and the scale of change you want to make.</p>
                    </article>
                    <article className="info-card">
                        <h3>What we offer</h3>
                        <p>From leadership academies to enterprise capability programs, we tailor the experience to fit your context.</p>
                    </article>
                    <article className="info-card">
                        <h3>What happens next</h3>
                        <p>We’ll schedule a short discovery conversation, understand your priorities, and outline the best next step for your team.</p>
                    </article>
                </div>
            </div>
            <form onSubmit={(event) => { event.preventDefault(); setSent(true) }}>
                <label>Work email<input type="email" placeholder="you@company.com" required /></label>
                <label>How can we help?<select defaultValue=""><option value="" disabled>Select an area of interest</option><option>Leadership development</option><option>Digital & data skills</option><option>Custom learning program</option></select></label>
                <button className="primary" type="submit">{sent ? 'Thanks — we’ll be in touch!' : <>Speak with our team <ArrowRight /></>}</button>
            </form>
        </section>
    )
}
