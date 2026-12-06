
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Clock3,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  School,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";

const school = {
  name: "R M Public Sr. Sec. School",
  address: "33 Feet Road, Block D2, Sanjay Colony, Sector 23, Ballabgarh, Faridabad, Haryana 121005",
  phone: "+91 80764 43227",
  email: "rmpublicschool23@gmail.com",
  udise: "06190111263",
};

const navigation = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Academics", href: "#academics" },
  { label: "Admissions", href: "#admissions" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

const academicCards = [
  {
    number: "01",
    title: "Foundational Learning",
    description:
      "Building strong learning foundations through curiosity, exploration and essential skills.",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Academic Development",
    description:
      "Encouraging students to develop knowledge, understanding and confidence in their studies.",
    icon: GraduationCap,
  },
  {
    number: "03",
    title: "Personal Growth",
    description:
      "Supporting the development of responsibility, creativity and a positive attitude towards learning.",
    icon: Sparkles,
  },
];

const values = [
  {
    title: "Learning",
    description:
      "Creating an environment where students are encouraged to explore knowledge.",
    icon: BookOpen,
  },
  {
    title: "Development",
    description:
      "Recognising the importance of academic and personal development.",
    icon: Users,
  },
  {
    title: "Guidance",
    description:
      "Supporting students throughout their educational journey.",
    icon: ShieldCheck,
  },
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="section-label">
      <span />
      {children}
    </div>
  );
}


function SchoolLogo() {
  return (
    <a href="#home" className="school-brand" aria-label={school.name}>
      <Image
        src="/logo.png"
        alt="R M Public Sr. Sec. School Logo"
        width={52}
        height={52}
        className="brand-logo"
        priority
      />
      <div className="brand-copy">
        <span className="brand-name">R M PUBLIC</span>
        <span className="brand-subtitle">SR. SEC. SCHOOL</span>
      </div>
    </a>
  );
}


export default function Home() {
  return (
    <main>
      {/* Announcement strip */}
      <div className="announcement-strip">
        <div className="container announcement-inner">
          <span className="announcement-dot" />
          <p>
            Welcome to R M Public Sr. Sec. School
          </p>
          <a href="#admissions">
            Explore Admissions <ArrowRight size={13} />
          </a>
        </div>
      </div>

      {/* Navigation */}
      <header className="site-header">
        <div className="container nav-inner">
          <SchoolLogo />

          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="nav-cta">
            Get in touch <ArrowUpRight size={15} />
          </a>

          <details className="mobile-menu">
            <summary aria-label="Open navigation menu">
              <Menu size={23} />
            </summary>
            <nav aria-label="Mobile navigation">
              {navigation.map((item) => (
                <a key={item.label} href={item.href}>
                  {item.label}
                </a>
              ))}
              <a href="#contact">Get in touch</a>
            </nav>
          </details>
        </div>
      </header>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-background" />
        <div className="hero-overlay" />

        <div className="container hero-content">
          <div className="hero-copy">
            <div className="hero-eyebrow">
              <span className="eyebrow-line" />
              WELCOME TO OUR SCHOOL
            </div>

            <h1>
              Every child has
              <br />
              a <span>future</span> worth
              <br />
              discovering.
            </h1>

            <p className="hero-description">
              A journey of learning, curiosity and growth begins
              here. Discover R M Public Sr. Sec. School.
            </p>

            <div className="hero-actions">
              <a href="#admissions" className="button button-gold">
                Admission Enquiry <ArrowRight size={17} />
              </a>
              <a href="#about" className="button button-outline">
                Discover our school
              </a>
            </div>

            <div className="hero-location">
              <MapPin size={15} />
              Ballabgarh, Faridabad, Haryana
            </div>
          </div>

          <div className="hero-side-note">
            <span className="hero-side-line" />
            <span>LEARN · GROW · DISCOVER</span>
          </div>
        </div>

        <div className="hero-bottom">
          <div className="container hero-bottom-inner">
            <span>R M PUBLIC SR. SEC. SCHOOL</span>
            <span>EDUCATION & DEVELOPMENT</span>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="intro-section section-padding" id="about">
        <div className="container intro-grid">
          <div className="intro-visual">
            <div className="intro-image" />
            <div className="intro-image-caption">
              <span className="caption-mark">R M</span>
              <div>
                <strong>A place to learn</strong>
                <span>A journey to grow</span>
              </div>
            </div>
            <div className="intro-vertical-label">
              OUR SCHOOL
            </div>
          </div>

          <div className="intro-copy">
            <SectionLabel>ABOUT OUR SCHOOL</SectionLabel>
            <h2>
              Education that
              <br />
              opens doors to
              <br />
              <span>possibilities.</span>
            </h2>

            <p>
              Welcome to R M Public Sr. Sec. School. We believe
              that education is an important journey of
              discovering knowledge, developing skills and
              preparing for the opportunities ahead.
            </p>

            <p>
              Located in Sanjay Colony, Ballabgarh, our school
              is committed to providing students with a place
              to learn, grow and move forward with confidence.
            </p>

            <a href="#contact" className="text-link">
              Know more about our school <ArrowRight size={17} />
            </a>

            <div className="intro-divider" />

            <div className="school-detail">
              <div className="school-detail-icon">
                <MapPin size={19} />
              </div>
              <div>
                <strong>Our location</strong>
                <span>{school.address}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Academic section */}
      <section className="academics-section section-padding" id="academics">
        <div className="container">
          <div className="section-heading">
            <div>
              <SectionLabel>OUR APPROACH</SectionLabel>
              <h2>
                Learning for
                <br />
                <span>every stage.</span>
              </h2>
            </div>
            <p>
              Education is more than lessons and textbooks.
              It is about building understanding, developing
              confidence and preparing for tomorrow.
            </p>
          </div>

          <div className="academic-grid">
            {academicCards.map((card) => {
              const Icon = card.icon;

              return (
                <article className="academic-card" key={card.number}>
                  <div className="academic-card-top">
                    <span>{card.number}</span>
                    <Icon size={27} strokeWidth={1.5} />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <a href="#contact" aria-label={`Enquire about ${card.title}`}>
                    <ArrowUpRight size={19} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="values-section section-padding">
        <div className="container values-grid">
          <div className="values-heading">
            <SectionLabel>WHAT MATTERS TO US</SectionLabel>
            <h2>
              The values
              <br />
              behind <span>learning.</span>
            </h2>
            <p>
              A meaningful educational experience begins with
              the right environment, encouragement and guidance.
            </p>
          </div>

          <div className="values-list">
            {values.map((value, index) => {
              const Icon = value.icon;

              return (
                <div className="value-item" key={value.title}>
                  <div className="value-icon">
                    <Icon size={22} />
                  </div>
                  <div className="value-copy">
                    <span>0{index + 1}</span>
                    <h3>{value.title}</h3>
                    <p>{value.description}</p>
                  </div>
                  <ChevronRight size={19} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Admissions */}
      <section className="admissions-section section-padding" id="admissions">
        <div className="container admissions-inner">
          <div className="admissions-decoration">
            <GraduationCap size={110} strokeWidth={0.8} />
          </div>
          <div className="admissions-content">
            <SectionLabel>TAKE THE NEXT STEP</SectionLabel>
            <h2>
              Your child&apos;s
              <br />
              journey starts <span>here.</span>
            </h2>
            <p>
              Interested in learning more about R M Public
              Sr. Sec. School? Get in touch with us for
              admission-related information and enquiries.
            </p>
            <div className="admissions-actions">
              <a
                href={`tel:${school.phone.replaceAll(" ", "")}`}
                className="button button-gold"
              >
                Call for Enquiry <Phone size={16} />
              </a>
              <a href="#contact" className="admissions-text-link">
                Contact the school <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="admissions-number">
            <span>GET IN TOUCH</span>
            <strong>R M</strong>
            <span>PUBLIC SCHOOL</span>
          </div>
        </div>
      </section>

      {/* Gallery placeholder */}
      <section className="gallery-section section-padding" id="gallery">
        <div className="container">
          <div className="section-heading gallery-heading">
            <div>
              <SectionLabel>OUR SCHOOL LIFE</SectionLabel>
              <h2>
                Moments that
                <br />
                <span>matter.</span>
              </h2>
            </div>
            <p>
              Explore moments from our school community.
              Photographs and school activities will be
              shared here as the gallery is updated.
            </p>
          </div>

          <div className="gallery-grid">
            <div className="gallery-tile gallery-tile-one">
              <div>
                <span>01</span>
                <strong>Learning</strong>
              </div>
            </div>
            <div className="gallery-tile gallery-tile-two">
              <div>
                <span>02</span>
                <strong>Growing</strong>
              </div>
            </div>
            <div className="gallery-tile gallery-tile-three">
              <div>
                <span>03</span>
                <strong>Discovering</strong>
              </div>
            </div>
          </div>
          <p className="gallery-note">
            <Clock3 size={14} />
            Official school photographs will be added to this gallery.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="contact-section section-padding" id="contact">
        <div className="container contact-grid">
          <div className="contact-copy">
            <SectionLabel>CONTACT US</SectionLabel>
            <h2>
              We&apos;re here
              <br />
              to <span>help.</span>
            </h2>
            <p>
              Have a question about our school or admissions?
              Contact us using the details below. We look
              forward to hearing from you.
            </p>

            <a
              className="contact-phone"
              href={`tel:${school.phone.replaceAll(" ", "")}`}
            >
              <Phone size={19} />
              {school.phone}
              <ArrowUpRight size={17} />
            </a>
          </div>

          <div className="contact-details">
            <div className="contact-detail">
              <div className="contact-icon">
                <MapPin size={21} />
              </div>
              <div>
                <span>VISIT OUR SCHOOL</span>
                <p>{school.address}</p>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=R+M+Public+Sr+Sec+School+33+Feet+Road+Sanjay+Colony+Ballabgarh+Faridabad+Haryana+121005"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Get directions <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <Phone size={21} />
              </div>
              <div>
                <span>CALL US</span>
                <p>{school.phone}</p>
                <a href={`tel:${school.phone.replaceAll(" ", "")}`}>
                  Call the school <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <Mail size={21} />
              </div>
              <div>
                <span>EMAIL US</span>
                <p>{school.email}</p>
                <a href={`mailto:${school.email}`}>
                  Send an email <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="contact-detail">
              <div className="contact-icon">
                <CalendarDays size={21} />
              </div>
              <div>
                <span>SCHOOL IDENTIFICATION</span>
                <p>UDISE Code: {school.udise}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <SchoolLogo />
              <p>
                Learning, growth and new possibilities.
                Welcome to R M Public Sr. Sec. School.
              </p>
            </div>

            <div className="footer-links">
              <h3>Explore</h3>
              {navigation.slice(0, 5).map((item) => (
                <a key={item.label} href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>

            <div className="footer-links">
              <h3>Contact</h3>
              <a href={`tel:${school.phone.replaceAll(" ", "")}`}>
                {school.phone}
              </a>
              <a href={`mailto:${school.email}`}>
                {school.email}
              </a>
              <a href="#contact">Our Location</a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>
              © 2026 R M Public Sr. Sec. School.
              All rights reserved.
            </p>
            <a href="#home">
              Back to top ↑
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
