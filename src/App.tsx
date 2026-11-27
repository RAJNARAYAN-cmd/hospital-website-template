import { FormEvent, ReactNode, useEffect, useState } from 'react'

type Route =
  | 'home'
  | 'about'
  | 'departments'
  | 'doctors'
  | 'appointment'
  | 'facilities'
  | 'contact'
  | 'login'

const routes: Route[] = [
  'home',
  'about',
  'departments',
  'doctors',
  'appointment',
  'facilities',
  'contact',
  'login',
]

const images = {
  consultation: '/assets/site/home/af886.png',
  hospital: '/assets/site/home/544f0.png',
  doctor1: '/assets/site/home/f2fc7.png',
  doctor2: '/assets/site/home/d9f36.png',
  doctor3: '/assets/site/home/51c3f.png',
  room: '/assets/site/home/1a94e.png',
  diagnostic: '/assets/site/home/f79f1.png',
  eye: '/assets/a333d.svg',
  loginMint: '/assets/a3126.svg',
  loginSky: '/assets/7d1f7.svg',
  loginMintMobile: '/assets/7d992.svg',
  loginSkyMobile: '/assets/7ed3e.svg',
}

const departments = [
  ['Cardiology', 'Prevention, diagnosis and personalised treatment for heart and vascular conditions.'],
  ['Neurology', 'Specialist care for conditions of the brain, spine and nervous system.'],
  ['Orthopaedics', 'Assessment, treatment and rehabilitation for bones, joints and movement.'],
  ['Paediatrics', 'Gentle, age-appropriate care for infants, children and adolescents.'],
  ['Dermatology', 'Expert support for skin, hair and nail health at every life stage.'],
  ['Oncology', 'Coordinated support and treatment planning for people facing cancer.'],
  ['Gynaecology', 'Respectful, personalised care for women’s health and wellbeing.'],
  ['General Medicine', 'Comprehensive care for everyday concerns and ongoing health conditions.'],
  ['Emergency Medicine', 'Timely assessment and urgent care when immediate medical help is needed.'],
]

const doctors = [
  ['Cardiology', images.doctor1],
  ['Neurology', images.doctor2],
  ['Orthopaedics', images.doctor3],
  ['Paediatrics', images.doctor1],
  ['Dermatology', images.doctor2],
  ['General Medicine', images.doctor3],
]

function getRoute(): Route {
  const value = window.location.hash.replace('#', '') as Route
  return routes.includes(value) ? value : 'home'
}

export default function App() {
  const [route, setRoute] = useState<Route>(getRoute)
  const [notice, setNotice] = useState('')

  useEffect(() => {
    const update = () => {
      setRoute(getRoute())
      setNotice('')
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  const navigate = (destination: Route) => {
    window.location.hash = destination
    if (getRoute() === destination) window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (route === 'login') return <LoginPage navigate={navigate} setNotice={setNotice} notice={notice} />

  return (
    <div className="site">
      <Header route={route} navigate={navigate} />
      {notice && (
        <button className="prototype-notice" onClick={() => setNotice('')} aria-label="Dismiss message">
          {notice}
        </button>
      )}
      {route === 'home' && <HomePage navigate={navigate} setNotice={setNotice} />}
      {route === 'about' && <AboutPage navigate={navigate} />}
      {route === 'departments' && <DepartmentsPage navigate={navigate} />}
      {route === 'doctors' && <DoctorsPage navigate={navigate} setNotice={setNotice} />}
      {route === 'appointment' && <AppointmentPage />}
      {route === 'facilities' && <FacilitiesPage navigate={navigate} />}
      {route === 'contact' && <ContactPage />}
      <Footer navigate={navigate} />
    </div>
  )
}

function Header({ route, navigate }: { route: Route; navigate: (route: Route) => void }) {
  const [open, setOpen] = useState(false)
  const links: [Route, string][] = [
    ['home', 'Home'],
    ['about', 'About'],
    ['departments', 'Departments'],
    ['doctors', 'Doctors'],
    ['facilities', 'Facilities'],
    ['contact', 'Contact'],
    ['login', 'Login'],
  ]

  return (
    <header className="site-header">
      <div className="utility-bar">Care that puts you first.</div>
      <div className="nav-wrap">
        <button className="brand" onClick={() => navigate('home')}>
          <span className="brand-mark">✚</span>
          <span>
            <strong>[Hospital Name]</strong>
            <small>[Hospital Tagline]</small>
          </span>
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([key, label]) => (
            <button className={route === key ? 'active' : ''} key={key} onClick={() => navigate(key)}>
              {label}
            </button>
          ))}
        </nav>
        <Button onClick={() => navigate('appointment')}>Book appointment</Button>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Open menu">
          ☰
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile navigation">
          {links.map(([key, label]) => (
            <button
              className={route === key ? 'active' : ''}
              key={key}
              onClick={() => {
                navigate(key)
                setOpen(false)
              }}
            >
              {label}
            </button>
          ))}
        </nav>
      )}
    </header>
  )
}

function Button({
  children,
  secondary = false,
  onClick,
  type = 'button',
}: {
  children: ReactNode
  secondary?: boolean
  onClick?: () => void
  type?: 'button' | 'submit'
}) {
  return (
    <button className={`site-button ${secondary ? 'secondary' : ''}`} onClick={onClick} type={type}>
      {children}
    </button>
  )
}

function PageIntro({
  page,
  eyebrow,
  title,
  description,
}: {
  page: string
  eyebrow: string
  title: ReactNode
  description: string
}) {
  return (
    <section className="page-intro">
      <div className="section-inner">
        <p className="breadcrumb">Home&nbsp;&nbsp;/&nbsp;&nbsp;{page}</p>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lead">{description}</p>
      </div>
    </section>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: ReactNode
  description?: string
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="lead">{description}</p>}
    </div>
  )
}

function InfoCard({
  number,
  title,
  description,
}: {
  number: string
  title: string
  description: string
}) {
  return (
    <article className="info-card">
      <strong className="card-number">{number}</strong>
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}

function DepartmentCard({
  title,
  description,
  navigate,
}: {
  title: string
  description: string
  navigate: (route: Route) => void
}) {
  return (
    <article className="department-card">
      <span className="medical-icon">✚</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <button className="text-link" onClick={() => navigate('doctors')}>
        Explore department ↗
      </button>
    </article>
  )
}

function DoctorCard({
  speciality,
  image,
  navigate,
  setNotice,
}: {
  speciality: string
  image: string
  navigate: (route: Route) => void
  setNotice: (message: string) => void
}) {
  return (
    <article className="doctor-card">
      <img src={image} alt={`[Doctor Name], ${speciality}`} />
      <div className="doctor-details">
        <h3>[Doctor Name]</h3>
        <strong>{speciality}</strong>
        <p>[Qualification]</p>
        <p>[Years of Experience]</p>
        <button className="profile-link" onClick={() => setNotice('No doctor profile screen is provided in the source design.')}>
          View profile
        </button>
        <Button onClick={() => navigate('appointment')}>Book appointment</Button>
      </div>
    </article>
  )
}

function EmergencyCard() {
  return (
    <article className="emergency-card">
      <p className="eyebrow">24 / 7 EMERGENCY SUPPORT</p>
      <h3>Care cannot always wait.</h3>
      <strong>[Emergency Helpline]</strong>
      <p>For urgent medical needs, contact the emergency team directly.</p>
    </article>
  )
}

function AppointmentCta({ navigate }: { navigate: (route: Route) => void }) {
  return (
    <section className="cta-wrap">
      <div className="appointment-cta">
        <div>
          <h2>Your health deserves<br />a little more attention.</h2>
          <p>Speak with our care team and take the next step.</p>
        </div>
        <Button secondary onClick={() => navigate('appointment')}>Book an appointment ↗</Button>
      </div>
    </section>
  )
}

function HomePage({
  navigate,
  setNotice,
}: {
  navigate: (route: Route) => void
  setNotice: (message: string) => void
}) {
  return (
    <main>
      <section className="home-hero">
        <div className="hero-split section-inner">
          <div className="hero-copy">
            <p className="eyebrow">EXPERT HANDS. HUMAN HEARTS.</p>
            <h1>Compassionate Care.<br />Advanced Healthcare.</h1>
            <p className="lead">At [Hospital Name], we bring medical expertise and human understanding together for care that feels personal.</p>
            <div className="button-row">
              <Button onClick={() => navigate('appointment')}>Book an appointment</Button>
              <Button secondary onClick={() => navigate('doctors')}>Find a doctor</Button>
            </div>
            <p className="tagline">[Hospital Tagline]&nbsp;&nbsp;·&nbsp;&nbsp;Patient-first care, every day.</p>
          </div>
          <div className="hero-photo">
            <img src={images.consultation} alt="Doctor speaking with a patient" />
            <div><span>✚</span><p><strong>The right care. The right support.</strong><br />Specialists who put you first.</p></div>
          </div>
        </div>
        <div className="quick-care section-inner">
          <div><h3>How can we help you?</h3><p>Your care journey starts here.</p></div>
          <button onClick={() => navigate('departments')}><small>FIND THE RIGHT CARE</small>Choose a department&nbsp;&nbsp;⌄</button>
          <button onClick={() => navigate('appointment')}><small>PLAN YOUR VISIT</small>[Appointment Date]&nbsp;&nbsp;⌄</button>
          <Button onClick={() => navigate('appointment')}>Request a visit ↗</Button>
        </div>
      </section>

      <section className="content-section">
        <div className="stats section-inner">
          {[['[XX]+', 'Medical specialists'], ['[XX]+', 'Specialist departments'], ['[XX]+', 'Years of care'], ['[XX]', 'Patient beds']].map(([value, label]) => (
            <div key={label}><strong>{value}</strong><span>{label}</span></div>
          ))}
        </div>
      </section>

      <section className="content-section">
        <div className="section-inner">
          <SectionHeading eyebrow="OUR DEPARTMENTS" title="Specialist expertise. Connected care." description="From everyday concerns to complex conditions, find the care that is right for you." />
          <div className="card-grid four">
            {departments.slice(0, 4).map(([title, description]) => <DepartmentCard key={title} title={title} description={description} navigate={navigate} />)}
          </div>
          <Button secondary onClick={() => navigate('departments')}>View all departments ↗</Button>
        </div>
      </section>

      <section className="content-section gray">
        <div className="section-inner split-section">
          <div>
            <SectionHeading eyebrow="THE WAY WE CARE" title={<>Expertise you trust.<br />Care you can feel.</>} description="A hospital experience built around what matters most — your health, your comfort and your peace of mind." />
            <p>At [Hospital Name], care is more than a treatment. It is time to listen, clear information and a team that stays by your side.</p>
            <EmergencyCard />
          </div>
          <div className="card-grid two">
            <InfoCard number="01" title="Specialist-led teams" description="Coordinated expertise and an individual care plan." />
            <InfoCard number="02" title="Modern diagnostics" description="Thoughtfully integrated technology for informed care." />
            <InfoCard number="03" title="People before process" description="Clear conversations and support at every stage." />
            <InfoCard number="04" title="Care within reach" description="Simple appointments and helpful patient guidance." />
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-inner">
          <SectionHeading eyebrow="PEOPLE BEHIND YOUR CARE" title="Meet your healthcare partners." description="Dedicated specialists. Shared expertise. A personal commitment to your wellbeing." />
          <div className="card-grid three">
            {doctors.slice(0, 3).map(([speciality, image]) => <DoctorCard key={speciality} speciality={speciality} image={image} navigate={navigate} setNotice={setNotice} />)}
          </div>
          <Button secondary onClick={() => navigate('doctors')}>Explore our doctors ↗</Button>
        </div>
      </section>

      <section className="content-section sky">
        <div className="section-inner split-section image-split">
          <img src={images.hospital} alt="Hospital reception" />
          <div>
            <SectionHeading eyebrow="DESIGNED FOR YOUR COMFORT" title={<>Advanced care.<br />Thoughtful spaces.</>} description="Discover a reassuring environment where modern medical facilities meet everyday comfort." />
            <ul><li>Advanced diagnostics and treatment spaces</li><li>Comfortable rooms and dedicated care areas</li><li>Accessible facilities and patient support</li></ul>
            <Button secondary onClick={() => navigate('facilities')}>Explore our facilities ↗</Button>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="section-inner">
          <SectionHeading eyebrow="PATIENT EXPERIENCES" title="Care that makes a difference." description="[Patient Testimonial] · Illustrative layout. Replace with approved patient stories and consent." />
          <div className="card-grid three">
            {['The team took time to explain each step. I felt listened to and supported throughout my visit.', 'From the first appointment to follow-up care, everything felt clear, organised and reassuring.', 'Kind people and thoughtful care made a difficult time a little easier for our family.'].map((quote) => (
              <article className="testimonial" key={quote}><strong>“</strong><p>“{quote}”</p><small>[Patient Name] · [Department]</small></article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section gray">
        <div className="section-inner">
          <SectionHeading eyebrow="HEALTH & WELLBEING" title="A little knowledge. A healthier you." description="Practical information for everyday wellbeing. Sample article content is replaceable." />
          <div className="card-grid three">
            {[
              ['PREVENTIVE HEALTH', 'Small habits for a healthier heart', images.consultation],
              ['PATIENT GUIDE', 'Preparing for your hospital visit', images.room],
              ['HEALTH EXPLAINED', 'Understanding routine health checks', images.diagnostic],
            ].map(([category, title, image]) => (
              <article className="article-card" key={title}>
                <img src={image} alt="" /><div><small>{category}</small><h3>{title}</h3><p>[Publish Date]&nbsp;&nbsp;·&nbsp;&nbsp;[Reading Time]</p>
                <button className="text-link" onClick={() => setNotice('No article detail screen is provided in the source design.')}>Read article ↗</button></div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <AppointmentCta navigate={navigate} />
    </main>
  )
}

function AboutPage({ navigate }: { navigate: (route: Route) => void }) {
  return (
    <main>
      <PageIntro page="About" eyebrow="OUR STORY" title={<>Better care begins<br />with a shared purpose.</>} description="Get to know [Hospital Name] — our people, our approach and our commitment to every patient." />
      <section className="content-section"><div className="section-inner split-section image-split">
        <img src={images.hospital} alt="Hospital interior" />
        <div><SectionHeading eyebrow="[HOSPITAL NAME]" title={<>A tradition of care.<br />A future of possibilities.</>} description="[Hospital Introduction]" />
        <p>Built on a belief that good healthcare should feel personal, [Hospital Name] brings specialists, technology and compassionate support together under one roof.</p>
        <p className="eyebrow journey">OUR JOURNEY</p><p>[Founding Year] — [Hospital History]<br />[Milestone Year] — [Hospital Milestone]<br />[Current Year] — [Latest Development]</p></div>
      </div></section>
      <InfoSection eyebrow="OUR PURPOSE" title="Guided by people. Driven by care." cards={[
        ['01', 'Our mission', '[Hospital Mission] · To deliver thoughtful, evidence-led care that respects every person and supports healthier communities.'],
        ['02', 'Our vision', '[Hospital Vision] · To make trusted, patient-centred healthcare more connected, accessible and reassuring.'],
      ]} gray />
      <InfoSection eyebrow="WHAT WE STAND FOR" title="Values that shape every interaction." cards={[
        ['01', 'Compassion', 'Listening with empathy and treating every person with dignity.'],
        ['02', 'Integrity', 'Clear information, responsible decisions and transparent care.'],
        ['03', 'Excellence', 'A commitment to learning, collaboration and better care.'],
      ]} />
      <InfoSection eyebrow="MEDICAL EXCELLENCE" title="Progress with a purpose." description="Our approach connects specialist expertise, modern diagnostics and a culture of continuous improvement." cards={[
        ['✚', '[Accreditation]', '[Accrediting Body] · [Year] · Replace with verified accreditation details.'],
        ['↗', '[Hospital Achievement]', '[Achievement Description] · Replace with approved milestones and awards.'],
        ['✓', 'Patient safety', '[Quality Initiative] · Describe your hospital’s approach to safer, coordinated care.'],
      ]} sky />
      <section className="content-section"><div className="section-inner">
        <SectionHeading eyebrow="OUR LEADERSHIP" title="People who lead with purpose." description="[Leadership Introduction] · Replace with approved leadership profiles." />
        <div className="card-grid three">{[images.doctor1, images.doctor2, images.doctor3].map((image) => (
          <article className="leader-card" key={image}><img src={image} alt="[Leader Name]" /><div><h3>[Leader Name]</h3><strong>[Leadership Role]</strong><p>[Leadership Biography] · A short introduction to experience, responsibilities and approach to patient care.</p></div></article>
        ))}</div>
      </div></section>
      <AppointmentCta navigate={navigate} />
    </main>
  )
}

function InfoSection({
  eyebrow,
  title,
  description,
  cards,
  gray,
  sky,
}: {
  eyebrow: string
  title: string
  description?: string
  cards: string[][]
  gray?: boolean
  sky?: boolean
}) {
  return (
    <section className={`content-section ${gray ? 'gray' : ''} ${sky ? 'sky' : ''}`}><div className="section-inner">
      <SectionHeading eyebrow={eyebrow} title={title} description={description} />
      <div className="card-grid three">{cards.map(([number, cardTitle, cardDescription]) => <InfoCard key={cardTitle} number={number} title={cardTitle} description={cardDescription} />)}</div>
    </div></section>
  )
}

function DepartmentsPage({ navigate }: { navigate: (route: Route) => void }) {
  return (
    <main>
      <PageIntro page="Departments" eyebrow="SPECIALIST CARE" title={<>Expertise for every<br />stage of life.</>} description="Explore our medical departments and find the right team for your health needs." />
      <section className="content-section"><div className="section-inner">
        <div className="search-panel"><label>Search departments<input placeholder="Search by department or condition" /></label><Button secondary>Search departments ↗</Button></div>
        <p className="directory-count">9 departments&nbsp;&nbsp;·&nbsp;&nbsp;Sample specialities — fully editable</p>
        <div className="card-grid three">{departments.map(([title, description]) => <DepartmentCard key={title} title={title} description={description} navigate={navigate} />)}</div>
      </div></section>
      <section className="content-section sky"><div className="section-inner split-section">
        <SectionHeading eyebrow="NOT SURE WHERE TO START?" title="We can help you find your next step." description="Share your concern with our care team. We will guide you towards the right department or specialist." />
        <EmergencyCard />
      </div></section>
      <AppointmentCta navigate={navigate} />
    </main>
  )
}

function DoctorsPage({ navigate, setNotice }: { navigate: (route: Route) => void; setNotice: (message: string) => void }) {
  return (
    <main>
      <PageIntro page="Doctors" eyebrow="MEET YOUR CARE TEAM" title={<>Experienced minds.<br />Compassionate people.</>} description="Find a specialist who listens, understands and helps you move forward with confidence." />
      <section className="content-section"><div className="section-inner">
        <div className="search-panel doctors-search"><label>Search doctors<input placeholder="Search by name or specialisation" /></label><label>Department<select><option>All departments</option></select></label><Button>Find a doctor ↗</Button></div>
        <p className="directory-count">6 specialist profiles&nbsp;&nbsp;·&nbsp;&nbsp;Sample directory</p>
        <div className="card-grid three">{doctors.map(([speciality, image], index) => <DoctorCard key={`${speciality}-${index}`} speciality={speciality} image={image} navigate={navigate} setNotice={setNotice} />)}</div>
      </div></section>
      <AppointmentCta navigate={navigate} />
    </main>
  )
}

function AppointmentPage() {
  const [submitted, setSubmitted] = useState(false)
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }
  return (
    <main>
      <PageIntro page="Appointment" eyebrow="APPOINTMENTS" title={<>Your next step<br />towards better health.</>} description="Request an appointment with [Hospital Name]. Our care team will help confirm your visit." />
      <section className="content-section gray"><div className="section-inner appointment-layout">
        <form className="site-form" onSubmit={submit}>
          <h3>Request your appointment</h3><p>First request · Specialist · Select required, not appointment confirmed.</p>
          <div className="form-grid">
            {['Patient name *', 'Phone number *', 'Email address *', 'Department *', 'Doctor', 'Preferred date *', 'Preferred time *', 'Patient status *'].map((label) => (
              <label key={label}>{label}<input required={label.includes('*')} placeholder={`[${label.replace(' *', '')}]`} /></label>
            ))}
          </div>
          <label>Reason for visit<textarea placeholder="Tell us how we can help." /></label>
          <label className="consent"><input type="checkbox" required /> I agree to be contacted about this request and have read the privacy notice.</label>
          <Button type="submit">Submit appointment request ↗</Button>
          {submitted && <p className="success-message">Your request is received. The hospital team will contact you to confirm availability.</p>}
        </form>
        <aside className="support-stack"><EmergencyCard /><div className="support-card"><h3>A simpler path to care.</h3><p><strong>01&nbsp;&nbsp;Share your preferences</strong><br />Choose the department, doctor and date that work for you.</p><p><strong>02&nbsp;&nbsp;Hear from our team</strong><br />We will contact you to discuss availability.</p><p><strong>03&nbsp;&nbsp;Visit with confidence</strong><br />Receive confirmation and preparation guidance.</p></div><div className="support-card sky-card"><h3>Prefer to speak to someone?</h3><p>[Contact Number]<br />[Email Address]<br />[Working Hours]</p></div></aside>
      </div></section>
      <InfoSection eyebrow="APPOINTMENT REQUEST STATES" title="Clear feedback at every step." description="Presentation states · Validation → Review → Request received. No appointment is confirmed until the hospital team contacts the patient." cards={[
        ['!', 'Please check your details.', 'Complete the required fields to continue.'],
        ['01 → 02', 'Review your request.', '[Patient Name] · [Department Name] · [Preferred Date]'],
        ['✓', 'Your request is received.', 'We will contact you to confirm appointment availability.'],
      ]} />
    </main>
  )
}

function FacilitiesPage({ navigate }: { navigate: (route: Route) => void }) {
  const facilities = [
    ['01', 'Advanced equipment', '[Equipment Details] · Technology supporting precise assessment and informed treatment.'],
    ['02', 'Operation theatres', '[Theatre Details] · Purpose-designed surgical spaces and coordinated specialist teams.'],
    ['03', 'Diagnostic laboratories', '[Laboratory Details] · Integrated testing to support timely clinical decisions.'],
    ['04', 'Intensive care units', '[ICU Details] · Dedicated monitoring and specialist support for critical care.'],
    ['05', 'Patient rooms', '[Room Details] · Comfortable, considered spaces for rest and recovery.'],
    ['06', 'Emergency facilities', '[Emergency Details] · Urgent assessment and support when care cannot wait.'],
    ['07', 'Pharmacy', '[Pharmacy Details] · Convenient access to prescribed medicines and guidance.'],
  ]
  return (
    <main>
      <PageIntro page="Facilities" eyebrow="SPACES DESIGNED FOR CARE" title={<>Advanced facilities.<br />A reassuring environment.</>} description="Discover thoughtfully designed spaces that support safer treatment and a more comfortable recovery." />
      <section className="content-section"><div className="section-inner split-section image-split">
        <img src={images.diagnostic} alt="Diagnostic suite" /><div><SectionHeading eyebrow="TECHNOLOGY WITH PURPOSE" title={<>Equipped for care.<br />Designed for people.</>} description="[Facilities Introduction] · Modern equipment and carefully planned spaces help our teams deliver coordinated, attentive care." /><p>[Equipment Name]<br />[Technology or Facility Highlight]<br />[Patient Benefit]</p></div>
      </div></section>
      <InfoSection eyebrow="OUR FACILITIES" title="Everything around your wellbeing." description="Replace the sample facility descriptions with services available at [Hospital Name]." cards={facilities} gray />
      <section className="content-section"><div className="section-inner"><SectionHeading eyebrow="A CLOSER LOOK" title="Spaces that support better care." description="[Hospital Image] · Replace all demonstration photography with client-approved images." />
        <div className="card-grid three">{[[images.hospital, '[Hospital Reception]'], [images.room, '[Patient Room]'], [images.diagnostic, '[Diagnostic Centre]']].map(([image, title]) => <article className="gallery-card" key={title}><img src={image} alt={title} /><h3>{title}</h3><p>[Facility Description]</p></article>)}</div>
      </div></section>
      <AppointmentCta navigate={navigate} />
    </main>
  )
}

function ContactPage() {
  const [sent, setSent] = useState(false)
  return (
    <main>
      <PageIntro page="Contact" eyebrow="WE ARE HERE TO HELP" title={<>Let’s make care<br />easier to reach.</>} description="Connect with [Hospital Name] for appointments, general enquiries and patient support." />
      <InfoSection eyebrow="" title="" cards={[
        ['01', 'Visit us', '[Hospital Address]\n[City, State, Postal Code]'],
        ['02', 'Call or email', '[Contact Number]\n[Email Address]'],
        ['03', 'Here when you need us', '[Working Hours]\nEmergency: [Emergency Helpline]'],
      ]} />
      <section className="content-section gray"><div className="section-inner contact-layout">
        <div><SectionHeading eyebrow="FIND YOUR WAY" title="We look forward to welcoming you." description="[Directions to Hospital] · Add parking, public transport and accessibility information here." /><div className="map-card"><span>⌖</span><h3>[Hospital Location Map]</h3><p>[Hospital Address]<br />Replace with the hospital’s map or location embed.</p><Button secondary>Get directions ↗</Button></div><p>[Working Hours]<br />[Contact Number] · [Email Address]</p><p className="text-link">Facebook ↗&nbsp;&nbsp;&nbsp;Instagram ↗&nbsp;&nbsp;&nbsp;LinkedIn ↗</p></div>
        <form className="site-form" onSubmit={(event) => { event.preventDefault(); setSent(true) }}><h3>Send us a message</h3><p>For general enquiries. Please do not send urgent or sensitive medical information.</p>
          <label>Full name *<input required placeholder="[Your Name]" /></label><label>Email address *<input required type="email" placeholder="[Email Address]" /></label><label>Phone number<input placeholder="[Phone Number]" /></label><label>Your message *<textarea required placeholder="How can we help?" /></label><label className="consent"><input type="checkbox" required /> I agree to the privacy notice and to being contacted about this enquiry.</label><Button type="submit">Send message ↗</Button>{sent && <p className="success-message">Your message has been sent for this prototype.</p>}
        </form>
      </div></section>
    </main>
  )
}

function Footer({ navigate }: { navigate: (route: Route) => void }) {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div><h3>[Hospital Name]</h3><p>[Hospital Tagline]<br />Thoughtful care. Clear answers. A healthier tomorrow.</p><p>[Hospital Address]<br />[Contact Number] · [Email Address]</p></div>
        <div><strong>Explore</strong><button onClick={() => navigate('about')}>About the hospital</button><button onClick={() => navigate('departments')}>Departments</button><button onClick={() => navigate('doctors')}>Our doctors</button><button onClick={() => navigate('facilities')}>Facilities</button></div>
        <div><strong>Patient support</strong><button onClick={() => navigate('appointment')}>Book an appointment</button><button onClick={() => navigate('contact')}>Contact us</button><span>[Working Hours]</span><span>[Emergency Helpline]</span></div>
      </div>
      <p>© [Year] [Hospital Name].&nbsp;&nbsp;All rights reserved.</p>
      <p>Facebook&nbsp;&nbsp;↗&nbsp;&nbsp;·&nbsp;&nbsp;Instagram&nbsp;&nbsp;↗&nbsp;&nbsp;·&nbsp;&nbsp;LinkedIn&nbsp;&nbsp;↗</p>
      <small>Privacy policy&nbsp;&nbsp;·&nbsp;&nbsp;Terms of use&nbsp;&nbsp;·&nbsp;&nbsp;Demo template — replace all sample content before publishing.</small>
    </footer>
  )
}

function LoginPage({
  navigate,
  notice,
  setNotice,
}: {
  navigate: (route: Route) => void
  notice: string
  setNotice: (message: string) => void
}) {
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(false)
  return (
    <main className="login-page">
      <picture className="accent accent-sky" aria-hidden="true"><source media="(max-width: 599px)" srcSet={images.loginSkyMobile} /><img src={images.loginSky} alt="" /></picture>
      <picture className="accent accent-mint" aria-hidden="true"><source media="(max-width: 599px)" srcSet={images.loginMintMobile} /><img src={images.loginMint} alt="" /></picture>
      <span className="medical-cross medical-cross-left" aria-hidden="true" /><span className="medical-cross medical-cross-right" aria-hidden="true" />
      <section className="login-shell" aria-labelledby="login-title">
        <form className="login-card" onSubmit={(event) => { event.preventDefault(); navigate('home') }}>
          <div className="hospital-identity"><div className="logo-placeholder">[Hospital Logo]</div><p className="hospital-name">[Hospital Name]</p></div>
          <header className="welcome"><h1 id="login-title">Welcome Back</h1><p>Sign in to access your healthcare portal.</p></header>
          <div className="fields"><label className="field"><span>Email Address / Username</span><input name="email" placeholder="Enter email or username" /></label>
            <label className="field"><span>Password</span><span className="password-control"><input name="password" type={showPassword ? 'text' : 'password'} placeholder="Enter your password" /><button className="eye-button" type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Show password"><img src={images.eye} alt="" /></button></span></label>
          </div>
          <div className="remember-row"><label className="checkbox-label"><input type="checkbox" checked={remember} onChange={(event) => setRemember(event.target.checked)} /><span>Remember Me</span></label><button type="button" onClick={() => setNotice('Forgot-password is represented as an existing design state, not a separate destination.')}>Forgot Password?</button></div>
          {notice && <p className="form-message">{notice}</p>}
          <div className="actions"><button className="button button-primary" type="submit">Sign In</button><button className="button button-secondary" type="button" onClick={() => navigate('home')}>Continue with Google</button></div>
          <div className="divider" /><div className="create-account"><span>New to our healthcare portal?</span><button type="button" onClick={() => setNotice('No create-account destination is provided in the source designs.')}>Create Account</button></div>
        </form>
        <p className="copyright">© [Hospital Name]</p>
      </section>
    </main>
  )
}
