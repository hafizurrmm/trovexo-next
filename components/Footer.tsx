import ContactForm from "./ContactForm";
import { Logo } from "./Header";

export function Contact() {
  return (
    <section className="sec contact" id="contact">
      <div className="wrap">
        <div>
          <span className="mono" style={{ color: "#fff", opacity: 0.8 }}>/ Contact</span>
          <h2 style={{ marginTop: 14 }}>Let&apos;s build the next stage of your business</h2>
          <ul>
            <li>Free 30-minute consultation</li>
            <li>NDA signed on request</li>
            <li>Written quote, no obligation</li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div>
          <Logo />
          <p>Software, design and growth for businesses that want to move faster.</p>
        </div>
        <div className="col">
          <h4>Services</h4>
          <a href="#services">Web development</a>
          <a href="#services">Mobile apps</a>
          <a href="#services">SaaS and ERP</a>
          <a href="#services">AI and automation</a>
        </div>
        <div className="col">
          <h4>Company</h4>
          <a href="#process">Process</a>
          <a href="#pricing">Pricing</a>
          <a href="#why">Why Trovexo</a>
          <a href="#faq">FAQ</a>
        </div>
        <div className="col">
          <h4>Contact</h4>
          <a href="#contact">Send an inquiry</a>
          {/* Add your real email, phone and office address here. */}
          <span style={{ fontSize: 14.5, color: "var(--muted)" }}>Add your email, phone and address.</span>
        </div>
        <div className="legal">
          <span>© 2026 Trovexo. All rights reserved.</span>
          <span>Privacy · Terms</span>
        </div>
      </div>
    </footer>
  );
}
