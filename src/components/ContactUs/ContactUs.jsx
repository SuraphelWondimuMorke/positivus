import './contactus.css'

function ContactUs() {
  return (
    <section id="contactus" className="contactus-section" aria-labelledby="contactus-title">
      <div className="contactus-header">
        <h2 id="contactus-title">Contact Us</h2>
        <p>Have a question or want to work together? Send us a message.</p>
      </div>
      <div className="contactus-container">
        <form className="contactus-form" action="">
          <label htmlFor="contact-name">Name</label>
          <input id="contact-name" name="name" type="text" placeholder="Name" required />
          <label htmlFor="contact-email">Email</label>
          <input id="contact-email" name="email" type="email" placeholder="Email" required />
          <label htmlFor="contact-message">Message</label>
          <textarea id="contact-message" name="message" placeholder="Message" rows="5" required />
          <button type="submit">Send Message</button>
        </form>
      </div>
    </section>
  )
}

export default ContactUs