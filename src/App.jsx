import { useEffect, useRef, useState } from 'react'
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import emailjs from '@emailjs/browser'
import { MessageCircle } from 'lucide-react'
import heroFallback from './assets/hero.png'
import './App.css'

const whatsappNumber = '+27823809362'
const contactEmail = 'info@essentialwaste.co.za'
const logoSrc = '/essential-waste-logo.png'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
}

function getLocalDateTimeInputValue(date = new Date()) {
  const pad = (value) => String(value).padStart(2, '0')
  const year = date.getFullYear()
  const month = pad(date.getMonth() + 1)
  const day = pad(date.getDate())
  const hours = pad(date.getHours())
  const minutes = pad(date.getMinutes())
  return `${year}-${month}-${day}T${hours}:${minutes}`
}

const EMAIL_SERVICE_ID = 'service_cl7v8dm'
const EMAIL_TEMPLATE_ID = 'template_kjv95ne'
const EMAIL_PUBLIC_KEY = 'qP-rwCQfSHhzPmRBQ'

emailjs.init(EMAIL_PUBLIC_KEY)

function Topbar({ isHomePage, onRent }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const aboutHref = isHomePage ? '#about' : '/#about'
  const contactHref = isHomePage ? '#contact' : '/#contact'

  const handleToggleMenu = () => setMenuOpen((value) => !value)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="topbar">
      <div className="site-logo">
        <img
          src={logoSrc}
          alt="Essential Waste logo"
          className="topbar-logo"
          onError={(event) => { event.currentTarget.style.display = 'none' }}
        />
      </div>

      <div className="topbar-body">
        <div className="topbar-title">
          <span className="eyebrow">Essential Waste</span>
          <h1>EcoSafe Waste Solutions</h1>
        </div>

        <button
          type="button"
          className={`hamburger-button ${menuOpen ? 'active' : ''}`}
          onClick={handleToggleMenu}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className={`topbar-nav ${menuOpen ? 'open' : ''}`}>
          <Link to="/" onClick={closeMenu}>Home</Link>
          <a href={aboutHref} onClick={closeMenu}>About Us</a>
          <Link to="/shop" onClick={closeMenu}>Shop</Link>
          <Link to="/what-is-medical-waste" onClick={closeMenu}>What is medical waste?</Link>
          <Link to="/what-is-a-skip" onClick={closeMenu}>What is a skip?</Link>
          <a href={contactHref} onClick={closeMenu}>Contact Us</a>
        </nav>
      </div>
    </header>
  )
}

function HomePage({ status, resultMessage, formRef, handleSubmit, onRent }) {
  return (
    <>
      <Topbar isHomePage={true} onRent={onRent} />
      <main>
        <section className="hero-section">
          <div className="hero-copy">
            <motion.span className="eyebrow accent" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
              Smart waste solutions for safer, cleaner operations
            </motion.span>
            <motion.h2 initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5 }}>
              Modern waste solutions for medical, commercial, and residential customers.
            </motion.h2>
            <motion.p initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6, delay: 0.1 }}>
              Professional service coordination, responsive bookings, and a trusted local partner for every disposal requirement.
            </motion.p>
            <motion.div className="hero-actions" initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.7, delay: 0.2 }}>
              <button type="button" className="button primary" onClick={onRent}>Rent a Skip</button>
            </motion.div>
          </div>
          <motion.div className="hero-panel" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
            <div className="hero-panel-card">
              <p className="panel-title">Why clients choose us</p>
              <ul>
                <li>Fast skip hire and waste collection</li>
                <li>Medical & commercial compliance</li>
                <li>Transparent pricing and support</li>
              </ul>
              <div className="stat-grid">
                <div>
                  <strong>98%</strong>
                  <span>On-time collections</span>
                </div>
                <div>
                  <strong>+250</strong>
                  <span>Trusted customers</span>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="section credibility-section">
          <div className="section-head">
            <p className="eyebrow accent">Why choose Essential Waste</p>
            <h2>Dependable waste services with an affordable, responsible approach</h2>
          </div>
          <div className="grid benefit-grid">
            {[
              { title: 'Affordable pricing', subtitle: 'Transparent rates with no hidden fees' },
              { title: 'Reliable service', subtitle: 'Consistent collections and responsive support' },
              { title: 'Top-rated provider', subtitle: 'Highly regarded by businesses across Alberton' },
              { title: '2 tonne capacity', subtitle: 'Handling large volumes with the right equipment' },
              { title: 'Environmentally responsible', subtitle: 'Sustainable disposal with compliance and care' }
            ].map((item, index) => (
              <motion.article key={item.title} className="card service-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: index * 0.08 }}>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section services-section">
          <div className="section-head">
            <p className="eyebrow">Our Services</p>
            <h2>Comprehensive service bundles for every need</h2>
          </div>
          <div className="grid cards-grid">
            {[
              { title: 'Medical Waste', subtitle: 'Secure handling and disposal', ctaLabel: 'Learn more', ctaLink: '/what-is-medical-waste' },
              { title: 'Skip Hire', subtitle: 'Flexible skip hire packages' },
              { title: 'General Waste', subtitle: 'Reliable everyday collection' },
              { title: 'PPE Supply', subtitle: 'On-demand protective equipment' }
            ].map((item, index) => (
              <motion.article key={item.title} className="card service-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: index * 0.1 }}>
                <h3>{item.title}</h3>
                <p>{item.subtitle}</p>
                {item.ctaLink && (
                  <Link to={item.ctaLink} className="button ghost">
                    {item.ctaLabel}
                  </Link>
                )}
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section skip-info-section">
          <div className="section-head">
            <p className="eyebrow accent">What is a skip?</p>
            <h2>Skip hire explained for safer, faster waste removal</h2>
          </div>
          <div className="grid shop-grid">
            <motion.article className="card service-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.5 }}>
              <h3>What a skip is</h3>
              <p>A skip is a sturdy, transportable waste container that is placed on site for loading with demolition debris, site clearance waste, general rubbish, or licensed commercial waste. Once full, we collect the skip and move the contents to an approved disposal or recycling facility.</p>
            </motion.article>
            <motion.article className="card service-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
              <h3>Why hire a skip?</h3>
              <p>Hiring a skip keeps work areas tidy, speeds up cleanup, and reduces the risk of unsafe waste handling. It also ensures you stay compliant with waste regulations and gives you the right capacity for the job.</p>
            </motion.article>
            <motion.article className="card service-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.5, delay: 0.2 }}>
              <h3>Ready to learn more</h3>
              <p>Find out how skip hire works, the best use cases, and why Essential Waste makes booking and removal easy.</p>
              <Link to="/what-is-a-skip" className="button ghost">Read the skip guide</Link>
            </motion.article>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="section-head">
            <p className="eyebrow accent">About Us</p>
            <h2>Built on safety, service and waste management expertise</h2>
          </div>
          <div className="about-grid">
            <motion.div className="about-copy" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.5 }}>
              <p>Operating in Alberton, we deliver service designed around our customers' operational requirements and the strict handling needs of medical waste.</p>
              <p>Our business has evolved through careful investment from local skip hire into a full-service waste management partner with licensed medical waste containment and compliant disposal pathways.</p>
              <p>We care for our customers, our team, and the environment with a strong commitment to safety and continuous improvement.</p>
              <ul className="about-list">
                <li>Customer-first service delivery across every job</li>
                <li>Health, safety and risk management integrated into operations</li>
                <li>Specialised medical waste handling and compliant disposal for clinics and healthcare sites</li>
                <li>Continuous learning and hazard care shared across the workforce</li>
              </ul>
            </motion.div>
          </div>
          <div className="product-image skip-image card full-width-image">
            <img src="/skips.png" alt="Essential Waste skip bin" className="cartoon-image" onError={(event) => { event.currentTarget.src = heroFallback }} />
          </div>
        </section>

        <section className="section vision-section">
          <div className="section-head">
            <p className="eyebrow accent">Vision & Mission</p>
            <h2>Driving waste services with purpose and progress</h2>
          </div>
          <div className="vision-grid">
            <motion.article className="card vision-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.5 }}>
              <h3>Our Vision</h3>
              <p>To create a safer, cleaner environment by transforming waste management into a reliable, scalable service for businesses and communities.</p>
            </motion.article>
            <motion.article className="card vision-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
              <h3>Our Mission</h3>
              <p>To deliver exceptional waste solutions with safety-first operations, responsive support, and sustainable practices that build trust every day.</p>
            </motion.article>
          </div>
        </section>

        <section className="section pricing-section">
          <div className="section-head">
            <p className="eyebrow accent">Reliable rental plans</p>
            <h2>Flexible 6–12 month service agreements tailored to your business</h2>
          </div>
          <div className="grid pricing-grid">
            {[
              { plan: '6 Month Service Agreement', price: 'R3,200 monthly', highlight: true },
              { plan: '12 Month Service Agreement', price: 'R2,920 monthly', highlight: false }
            ].map((tier, index) => (
              <motion.article key={tier.plan} className={`card pricing-card ${tier.highlight ? 'featured-plan' : ''}`} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: index * 0.12 }}>
                <h3>{tier.plan}</h3>
                <strong>{tier.price}</strong>
                <p>Fixed-term waste skip rental with reliable support, consistent service, and all-inclusive operational coverage.</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-head">
            <p className="eyebrow">Contact us</p>
            <h2>Send your request directly to our team</h2>
          </div>
          <div className="contact-grid">
            <motion.form ref={formRef} className="contact-form card" onSubmit={handleSubmit} initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5 }}>
              <label>
                Name
                <input name="user_name" type="text" required placeholder="Full name" />
              </label>
              <label>
                Email
                <input name="user_email" type="email" required placeholder="Your email" />
              </label>
              <label>
                Phone
                <input name="user_phone" type="tel" required placeholder="WhatsApp or phone" />
              </label>
              <label>
                Enquiry
                <select name="inquiry_type" required defaultValue="">
                  <option value="">Select an option</option>
                  <option value="skip">Skip enquiry</option>
                  <option value="medical">Medical waste enquiry</option>
                  <option value="trash">210L multi-purpose trash can enquiry</option>
                </select>
              </label>
              <label>
                Message
                <textarea name="message" rows="5" required placeholder="Tell us about your project" />
              </label>
              <input type="hidden" name="contact_email" value={contactEmail} />
              <button type="submit" className="button primary" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending...' : 'Send Request'}
              </button>
              {resultMessage && <p className={`form-feedback ${status}`}>{resultMessage}</p>}
            </motion.form>

            <motion.div className="contact-info card" initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
              <p className="eyebrow accent">Fast support</p>
              <h3>Get a direct response</h3>
              <p>Our team is ready to help with skip hire, medical waste, and commercial disposal.</p>
              <div className="info-block">
                <strong>WhatsApp</strong>
                <a href={`https://api.whatsapp.com/send?phone=${whatsappNumber}`} target="_blank" rel="noreferrer">+27 82 380 9362</a>
              </div>
              <div className="info-block">
                <strong>Email</strong>
                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
              </div>
              <div className="info-block">
                <strong>Support</strong>
                <span>Response within 2 business hours</span>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="footer-bar">
        <p>© 2026 Essential Waste | Created by GeekGuruHub</p>
      </footer>
    </>
  )
}

function ShopPage({ onOrder, onRent }) {
  const products = [
    {
      title: '25L Biohazard Waste Box',
      subtitle: 'Secure medical waste containment for safe disposal pickup',
      image: 'https://mnewaste.com/cdn/shop/files/25l-biohazard-waste-box-medical-waste-disposal.png?v=1777759873&width=800'
    },
    {
      title: '50L Biohazard Waste Box',
      subtitle: 'High-capacity disposal boxes for clinical and facility use',
      image: 'https://mnewaste.com/cdn/shop/files/50l-biohazard-waste-box-medical-waste-disposal.png?v=1777759984&width=800'
    },
    {
      title: '142L Biohazard Waste Box',
      subtitle: 'Bulk containment with compliant disposal handling',
      image: 'https://mnewaste.com/cdn/shop/files/142l-biohazard-waste-box-medical-waste-disposal.png?v=1777759711&width=800'
    },
    {
      title: 'Medical Waste Bags',
      subtitle: 'Red liner waste bags designed for infectious and clinical disposal',
      image: 'https://mnewaste.com/cdn/shop/files/red_bags.png?v=1773160624&width=800'
    },
    {
      title: 'Biohazard Sealing Tape',
      subtitle: '50mm tape for secure closure and compliant disposal labels',
      image: 'https://mnewaste.com/cdn/shop/products/biohazard-tape-medical-waste-sealing-tape-50mm.png?v=1777759415&width=800'
    },
    {
      title: '1L Sharps Container',
      subtitle: 'Compact sharps disposal container with safe pickup support',
      image: 'https://mnewaste.com/cdn/shop/products/1l-sharps-container-medical-waste-disposal.png?v=1777758347&width=800'
    }
  ]

  return (
    <>
      <Topbar isHomePage={false} onRent={onRent} />
      <main>
        <section className="section shop-section">
          <div className="section-head">
            <p className="eyebrow accent">Online shop</p>
            <h2>Medical containment supplies and compliance-ready waste products</h2>
          </div>
          <div className="grid shop-grid">
            {products.map((product, index) => (
              <motion.article key={product.title} className="card product-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ delay: index * 0.08 }}>
                <div className="product-image">
                  <img src={product.image} alt={product.title} />
                </div>
                <div className="product-copy">
                  <h3>{product.title}</h3>
                  <p>{product.subtitle}</p>
                  <button type="button" className="button ghost" onClick={() => onOrder(product)}>
                    Order now
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </section>
      </main>
      <footer className="footer-bar">
        <p>© 2026 Essential Waste | Created by GeekGuruHub</p>
      </footer>
    </>
  )
}

function MedicalWastePage({ onRent }) {
  const navigate = useNavigate()

  const handleContactClick = (e) => {
    e.preventDefault()
    navigate('/')
    setTimeout(() => {
      const el = document.getElementById('contact')
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }, 60)
  }

  return (
    <>
      <Topbar isHomePage={false} onRent={onRent} />
      <main>
        <section className="section shop-section">
          <div className="section-head">
            <p className="eyebrow accent">Safe & Compliant Medical Waste Disposal</p>
            <h2>Protecting people, communities, and the environment</h2>
          </div>
          <div className="grid shop-grid medical-waste-grid">
            <div className="card service-card">
              <p>We provide professional medical waste disposal solutions designed to help healthcare facilities, clinics, laboratories, pharmacies, and medical practitioners safely manage hazardous waste. Our services ensure that all medical waste is collected, transported, treated, and disposed of in compliance with health, safety, and environmental regulations.</p>
              <p>From infectious materials and sharps to pharmaceutical and pathological waste, we handle every aspect of the disposal process with strict attention to safety, reliability, and regulatory compliance.</p>

              <h3>Our Medical Waste Services Include:</h3>
              <ul>
                <li>✔ Safe collection and transportation of medical waste</li>
                <li>✔ Sharps disposal and secure containment solutions</li>
                <li>✔ Hazardous and infectious waste management</li>
                <li>✔ Pharmaceutical waste disposal</li>
                <li>✔ Scheduled collections tailored to your facility’s needs</li>
                <li>✔ Environmentally responsible treatment and disposal methods</li>
                <li>✔ Full compliance with healthcare and waste management regulations</li>
              </ul>

              <h3>Why Choose Our Medical Waste Disposal Service?</h3>
              <ul>
                <li><strong>Safety First</strong> – We prioritise the health and safety of staff, patients, and communities through secure handling procedures.</li>
                <li><strong>Regulatory Compliance</strong> – Our disposal processes meet industry and environmental standards, giving your business peace of mind.</li>
                <li><strong>Reliable & Efficient Service</strong> – We offer dependable collection schedules to ensure waste is removed safely and on time.</li>
                <li><strong>Environmentally Responsible</strong> – We are committed to minimising environmental impact through responsible waste treatment practices.</li>
              </ul>

              <h3>Industries We Serve</h3>
              <ul>
                <li>Hospitals & Clinics</li>
                <li>Dental Practices</li>
                <li>Veterinary Clinics</li>
                <li>Laboratories</li>
                <li>Pharmacies</li>
                <li>Nursing Homes & Care Facilities</li>
                <li>Medical Centers & Healthcare Providers</li>
              </ul>

              <div className="service-cta">
                <a href="/#contact" className="button primary" onClick={handleContactClick}>Contact us about medical waste hire</a>
              </div>
            </div>
            <div className="product-image medical-waste-image card">
              <img src="/medical%20waste.png" alt="Medical waste disposal" />
            </div>
          </div>
        </section>
      </main>
      <footer className="footer-bar">
        <p>© 2026 Essential Waste | Created by GeekGuruHub</p>
      </footer>
    </>
  )
}

function SkipInfoPage({ onRent }) {
  return (
    <>
      <Topbar isHomePage={false} onRent={onRent} />
      <main>
        <section className="section shop-section">
          <div className="section-head">
            <p className="eyebrow accent">What is a skip?</p>
            <h2>Why hiring a skip is the easiest way to manage waste</h2>
          </div>
          <div className="grid shop-grid">
            <motion.article className="card product-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.5 }}>
              <h3>What a skip is</h3>
              <p>A skip is a sturdy, transportable waste container that is delivered to your site and filled with general waste, renovation debris, or business rubbish. When it is full, Essential Waste collects it and disposes of the contents through the correct licensed waste stream.</p>
            </motion.article>
            <motion.article className="card product-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.5, delay: 0.1 }}>
              <h3>Why hire a skip?</h3>
              <p>Hiring a skip keeps your workplace clean, reduces manual handling, and saves time on waste removal. It also protects your team from hazards, prevents illegal tipping, and helps you stay compliant with local waste regulations.</p>
            </motion.article>
            <motion.article className="card product-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.5, delay: 0.2 }}>
              <h3>Common uses for a skip</h3>
              <p>Skips are great for home renovations, site clearouts, commercial refurbishments, event cleanup, garden waste removal and any project where you need a fast, organised way to collect bulk rubbish.</p>
              <button type="button" className="button primary" onClick={onRent}>Book a skip</button>
            </motion.article>
            <div className="product-image skip-image card">
              <img src="/Skip.png" alt="Skip hire container" />
            </div>
          </div>

          <section className="section skip-rules-section">
            <div className="card product-card">
              <h3>What is allowed in a skip?</h3>
              <p>Your typical skip is very robust and accepts most general waste. If you're unsure about a specific item, please ask when booking and one of our team will advise you.</p>
              <p>The most common exceptions are listed below:</p>
              <ul>
                <li>Electrical waste</li>
                <li>Plasterboard</li>
                <li>Paint tins</li>
                <li>Clinical wastes</li>
                <li>Gas cylinders & aerosols</li>
                <li>Liquids</li>
                <li>Tyres</li>
                <li>Mattresses</li>
                <li>Batteries</li>
              </ul>
            </div>
            <div className="card product-card">
              <h3>210L multi-purpose trash cans</h3>
              <p>210L containers are useful for a range of smaller applications, including:</p>
              <ol>
                <li>Small garden refuse</li>
                <li>Household recycling</li>
                <li>Various events</li>
                <li>Offices</li>
                <li>Concerts and public gatherings</li>
              </ol>
              <p>Various options are available, so for more information please enquire and our team will help you choose the right size and service.</p>
            </div>
          </section>
        </section>
      </main>
      <footer className="footer-bar">
        <p>© 2026 Essential Waste | Created by GeekGuruHub</p>
      </footer>
    </>
  )
}

function OrderModal({ product, isOpen, onClose, onSubmit, status, resultMessage, orderFormRef }) {
  if (!isOpen || !product) return null

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <motion.div className="modal-card" initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h3>Order request</h3>
          <button type="button" className="close-button" onClick={onClose}>&times;</button>
        </div>
        <p className="modal-note">
          Orders are subject to stock availability. We will confirm availability before processing your request.
          At the end, choose whether to send the order request by email or WhatsApp.
        </p>
        <form ref={orderFormRef} className="order-form" onSubmit={onSubmit}>
          <input type="hidden" name="contact_email" value={contactEmail} />
          <input type="hidden" name="product_name" value={product.title} />
          <label>
            Name
            <input name="user_name" type="text" required placeholder="Full name" />
          </label>
          <label>
            Email
            <input name="user_email" type="email" required placeholder="Your email" />
          </label>
          <label>
            Phone
            <input name="user_phone" type="tel" required placeholder="WhatsApp or phone" />
          </label>
          <label>
            Send via
            <select name="send_channel" defaultValue="email">
              <option value="email">Email</option>
              <option value="whatsapp">WhatsApp</option>
            </select>
          </label>
          <label>
            Additional details
            <textarea name="order_note" rows="4" placeholder="Tell us any details or requests" />
          </label>
          <button type="submit" className="button primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending request...' : 'Send order request'}
          </button>
          {resultMessage && <p className={`form-feedback ${status}`}>{resultMessage}</p>}
        </form>
      </motion.div>
    </div>
  )
}

function RentSkipModal({ isOpen, onClose, onSubmit, status, resultMessage, rentFormRef }) {
  if (!isOpen) return null

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <motion.div className="modal-card" initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }} onClick={(event) => event.stopPropagation()}>
        <div className="modal-header">
          <h3>Book a Skip Today</h3>
          <button type="button" className="close-button" onClick={onClose}>&times;</button>
        </div>

        <form ref={rentFormRef} className="order-form" onSubmit={onSubmit}>
          <input type="hidden" name="contact_email" value={contactEmail} />
          <input type="hidden" name="request_type" value="Book a skip" />
          <label>
            Full Name *
            <input name="user_name" type="text" required placeholder="Full name" />
          </label>
          <label>
            Company Name
            <input name="company_name" type="text" placeholder="Company name" />
          </label>
          <label>
            How many bins do you need? *
            <input name="bins_quantity" type="number" min="1" required placeholder="Number of bins" />
          </label>
          <label>
            What size skip do you need? *
            <select name="skip_size" required defaultValue="">
              <option value="">Select skip size</option>
              <option value="2m3">2m³</option>
              <option value="3m3">3m³</option>
              <option value="4m3">4m³</option>
              <option value="5m3">5m³</option>
              <option value="6m3">6m³</option>
              <option value="7m3">7m³</option>
              <option value="8m3">8m³</option>
              <option value="9m3">9m³</option>
              <option value="10m3">10m³</option>
              <option value="11m3">11m³</option>
            </select>
          </label>
          <label>
            Delivery Date/Time *
            <input name="delivery_date" type="datetime-local" required />
          </label>
          <label>
            Collected Date/Time *
            <input name="collection_date" type="datetime-local" required min={getLocalDateTimeInputValue()} />
          </label>
          <label>
            Email *
            <input name="user_email" type="email" required placeholder="Your email" />
          </label>
          <label>
            Phone *
            <input name="user_phone" type="tel" required placeholder="Your phone" />
          </label>
          <label>
            Address *
            <textarea name="address" rows="2" required placeholder="Delivery address" />
          </label>
          <label>
            Send via *
            <select name="send_channel" required defaultValue="email">
              <option value="email">Email</option>
              <option value="whatsapp">WhatsApp</option>
              <option value="both">Both Email & WhatsApp</option>
            </select>
          </label>
          <label>
            Message
            <textarea name="order_note" rows="3" placeholder="Any additional details" />
          </label>
          <button type="submit" className="button primary" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending...' : 'Submit'}
          </button>
          {resultMessage && <p className={`form-feedback ${status}`}>{resultMessage}</p>}
        </form>
      </motion.div>
    </div>
  )
}

export default function App() {
  const [isReady, setIsReady] = useState(false)
  const [status, setStatus] = useState('idle')
  const [resultMessage, setResultMessage] = useState('')
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false)
  const [selectedOrder, setSelectedOrder] = useState(null)
  const [orderStatus, setOrderStatus] = useState('idle')
  const [orderResultMessage, setOrderResultMessage] = useState('')
  const [isRentModalOpen, setIsRentModalOpen] = useState(false)
  const [rentStatus, setRentStatus] = useState('idle')
  const [rentResultMessage, setRentResultMessage] = useState('')
  const formRef = useRef(null)
  const orderFormRef = useRef(null)
  const rentFormRef = useRef(null)

  useEffect(() => {
    const timer = window.setTimeout(() => setIsReady(true), 1200)
    return () => window.clearTimeout(timer)
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return
    if (!formRef.current) {
      console.error('Contact form reference is not available.')
      setStatus('error')
      setResultMessage('Unable to access the contact form. Please refresh the page and try again.')
      return
    }

    setStatus('sending')
    setResultMessage('Sending your request...')

    const formData = new FormData(formRef.current)
    const inquiryType = formData.get('inquiry_type') || 'General enquiry'
    const messageText = formData.get('message') || ''
    const templateParams = {
      name: formData.get('user_name') || '',
      email: formData.get('user_email') || '',
      contact_email: formData.get('contact_email') || contactEmail,
      title: `Contact form — ${inquiryType}`,
      inquiry_type: inquiryType,
      message: `Inquiry: ${inquiryType}\n\n${messageText}`
    }

    try {
      const response = await emailjs.send(
        EMAIL_SERVICE_ID,
        EMAIL_TEMPLATE_ID,
        templateParams
      )

      if (response.status === 200) {
        setStatus('sent')
        setResultMessage('Message sent successfully. We will respond shortly.')
        formRef.current.reset()
      } else {
        throw new Error('Failed to send message')
      }
    } catch (error) {
      console.error('EmailJS error:', error)
      setStatus('error')
      setResultMessage('Unable to send message right now. Please email us directly.')
    }
  }

  const openOrderModal = (product) => {
    setSelectedOrder(product)
    setIsOrderModalOpen(true)
    setOrderStatus('idle')
    setOrderResultMessage('')
  }

  const closeOrderModal = () => {
    setIsOrderModalOpen(false)
    setSelectedOrder(null)
    setOrderStatus('idle')
    setOrderResultMessage('')
  }

  const openRentModal = () => {
    setIsRentModalOpen(true)
    setRentStatus('idle')
    setRentResultMessage('')
  }

  const closeRentModal = () => {
    setIsRentModalOpen(false)
    setRentStatus('idle')
    setRentResultMessage('')
    if (rentFormRef.current) rentFormRef.current.reset()
  }

  const handleRentSubmit = async (event) => {
    event.preventDefault()
    if (rentStatus === 'sending') return
    if (!rentFormRef.current) return

    const formData = new FormData(rentFormRef.current)
    const channel = formData.get('send_channel') || 'email'
    const collectionValue = formData.get('collection_date')?.toString() || ''
    const collectionDate = collectionValue ? new Date(collectionValue) : null
    const now = new Date()
    now.setSeconds(0, 0)

    if (!collectionDate || collectionDate < now) {
      setRentStatus('error')
      setRentResultMessage('Collected date cannot be in the past. Please choose a future date and time.')
      return
    }

    setRentStatus('sending')
    setRentResultMessage('Sending your skip rental request...')

    const sendViaEmail = async () => {
      try {
const company = formData.get('company_name') || ''
      const bins = formData.get('bins_quantity') || ''
      const skipSize = formData.get('skip_size') || ''
      const delivery = formData.get('delivery_date') || ''
      const collection = formData.get('collection_date') || ''
      const email = formData.get('user_email') || ''
      const phone = formData.get('user_phone') || ''
      const address = formData.get('address') || ''
      const note = formData.get('order_note') || ''

      const templateParams = {
        name: formData.get('user_name') || '',
        email,
        contact_email: formData.get('contact_email') || contactEmail,
        title: `Skip Rental Request — ${skipSize} / ${bins} bins`,
        message: `Company: ${company}\nBins: ${bins}\nSkip Size: ${skipSize}\nDelivery: ${delivery}\nCollection: ${collection}\nEmail: ${email}\nPhone: ${phone}\nAddress: ${address}\nDetails: ${note}`
      }

        const response = await emailjs.send(
          EMAIL_SERVICE_ID,
          EMAIL_TEMPLATE_ID,
          templateParams
        )

        if (response.status === 200) {
          return true
        }

        console.error('EmailJS rent error:', response)
        return false
      } catch (error) {
        console.error('EmailJS error:', error)
        return false
      }
    }

    const sendViaWhatsApp = () => {
      const name = formData.get('user_name') || ''
      const company = formData.get('company_name') || ''
      const bins = formData.get('bins_quantity') || ''
      const skipSize = formData.get('skip_size') || ''
      const delivery = formData.get('delivery_date') || ''
      const collection = formData.get('collection_date') || ''
      const email = formData.get('user_email') || ''
      const phone = formData.get('user_phone') || ''
      const address = formData.get('address') || ''
      const note = formData.get('order_note') || ''

      const message = `Skip Rental Request%0AName: ${name}%0ACompany: ${company}%0ABins: ${bins}%0ASkip Size: ${skipSize}%0ADelivery: ${delivery}%0ACollection: ${collection}%0AEmail: ${email}%0APhone: ${phone}%0AAddress: ${address}%0ADetails: ${note}`
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${message}`
      window.open(whatsappUrl, '_blank')
      return true
    }

    try {
      if (channel === 'email') {
        const success = await sendViaEmail()
        if (success) {
          setRentStatus('sent')
          setRentResultMessage('Skip rental request sent by email. We will contact you with availability shortly.')
          rentFormRef.current.reset()
        } else {
          throw new Error('Email send failed')
        }
      } else if (channel === 'whatsapp') {
        sendViaWhatsApp()
        setRentStatus('sent')
        setRentResultMessage('WhatsApp message opened. We will follow up with your booking details.')
        rentFormRef.current.reset()
      } else if (channel === 'both') {
        sendViaWhatsApp()
        const emailSuccess = await sendViaEmail()
        if (!emailSuccess) throw new Error('Email send failed')
        setRentStatus('sent')
        setRentResultMessage('Request sent via WhatsApp and email. We will follow up shortly.')
        rentFormRef.current.reset()
      }

      setTimeout(() => {
        closeRentModal()
      }, 2500)
    } catch (error) {
      console.error('Error:', error)
      setRentStatus('error')
      setRentResultMessage('Unable to send your request right now. Please try again later or contact us directly.')
    }
  }

  const handleOrderSubmit = async (event) => {
    event.preventDefault()
    if (orderStatus === 'sending') return
    if (!orderFormRef.current) return

    const formData = new FormData(orderFormRef.current)
    const channel = formData.get('send_channel') || 'email'

    setOrderStatus('sending')
    setOrderResultMessage('Sending order request...')

    if (channel === 'whatsapp') {
      const name = formData.get('user_name') || ''
      const email = formData.get('user_email') || ''
      const phone = formData.get('user_phone') || ''
      const note = formData.get('order_note') || ''
      const productName = formData.get('product_name') || ''
      const message = `Order request for ${productName}%0AName: ${name}%0AEmail: ${email}%0APhone: ${phone}%0ADetails: ${note}%0AStock availability and confirmation required.`
      const whatsappUrl = `https://api.whatsapp.com/send?phone=${whatsappNumber}&text=${message}`
      window.open(whatsappUrl, '_blank')
      setOrderStatus('sent')
      setOrderResultMessage('WhatsApp message opened. We will follow up after confirmation.')
      orderFormRef.current.reset()
      return
    }

    try {
      const productName = formData.get('product_name') || ''
      const phone = formData.get('user_phone') || ''
      const note = formData.get('order_note') || ''
      const templateParams = {
        name: formData.get('user_name') || '',
        email: formData.get('user_email') || '',
        contact_email: formData.get('contact_email') || contactEmail,
        title: `Order Request: ${productName}`,
        message: `Product: ${productName}\nPhone: ${phone}\nDetails: ${note}`
      }
      const response = await emailjs.send(
        EMAIL_SERVICE_ID,
        EMAIL_TEMPLATE_ID,
        templateParams
      )

      if (response.status === 200) {
        setOrderStatus('sent')
        setOrderResultMessage('Order request sent by email. We will check availability and follow up shortly.')
        orderFormRef.current.reset()
        setTimeout(() => {
          closeOrderModal()
        }, 2500)
      } else {
        throw new Error('Failed to send order request')
      }
    } catch (error) {
      console.error('EmailJS error:', error)
      setOrderStatus('error')
      setOrderResultMessage('Unable to send order request right now. Please try again or contact us directly.')
    }
  }

  return (
    <BrowserRouter>
      <div className="app-shell">
        <AnimatePresence>
          {!isReady && (
            <motion.div className="loading-screen" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <motion.div className="loading-card" initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
                <div className="spinner" />
                <p>Loading Essential Waste platform...</p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className={`app-content ${isReady ? 'ready' : 'hidden'}`}>
          <Routes>
            <Route path="/" element={
              <HomePage
                status={status}
                resultMessage={resultMessage}
                formRef={formRef}
                handleSubmit={handleSubmit}
                onRent={openRentModal}
              />
            } />
            <Route path="/shop" element={<ShopPage onOrder={openOrderModal} onRent={openRentModal} />} />
            <Route path="/what-is-a-skip" element={<SkipInfoPage onRent={openRentModal} />} />
            <Route path="/what-is-medical-waste" element={<MedicalWastePage onRent={openRentModal} />} />
          </Routes>
          <OrderModal
            product={selectedOrder}
            isOpen={isOrderModalOpen}
            onClose={closeOrderModal}
            onSubmit={handleOrderSubmit}
            status={orderStatus}
            resultMessage={orderResultMessage}
            orderFormRef={orderFormRef}
          />
          <RentSkipModal
            isOpen={isRentModalOpen}
            onClose={closeRentModal}
            onSubmit={handleRentSubmit}
            status={rentStatus}
            resultMessage={rentResultMessage}
            rentFormRef={rentFormRef}
          />
        </div>

        <a className="whatsapp-fab" href={`https://api.whatsapp.com/send?phone=${whatsappNumber}&text=Hi%20Essential%20Waste,%20I%20need%20help%20with%20waste%20services.`} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp">
          <MessageCircle size={28} />
        </a>
      </div>
    </BrowserRouter>
  )
}
