import './Contact.css'

function Contact({email , github, linkedin}) {
    return(
        <section className="contact">
            <h2>Contact</h2>
            <p>Email: {email}</p>
            <p>GitHub: {github}</p>     
            <p>LinkedIn: {linkedin}</p>
        </section>
    )
}
export default Contact;