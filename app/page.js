'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import LightboxModal from '@/components/LightboxModal';
import {
  Mail,
  Link2,
  Globe,
  MapPin,
  ArrowRight,
  Copy,
  Check,
  ExternalLink,
  ZoomIn,
  Award,
  Briefcase,
  AtSign,
} from 'lucide-react';
import styles from './page.module.css';

/* ============================================================
   DATA
   ============================================================ */

const expertise = [
  'Brand Identity Design',
  'Logo Design & Redesign',
  'Campaign Creative Direction',
  'Social Media Design',
  'Print & Editorial Design',
  'Packaging Design',
  'Art Direction',
];

const software = [
  { name: 'Adobe Photoshop', icon: '🎨' },
  { name: 'Adobe Illustrator', icon: '✒️' },
  { name: 'Da Vinci Resolve', icon: '🎬' },
  { name: 'Adobe Premiere Pro', icon: '📽️' },
];

const categories = ['All', 'Branding & Logo', 'Campaigns', 'Posters', 'Carousel', 'Packaging'];

const projects = [
  {
    id: 'farshieh',
    category: 'Branding & Logo',
    title: 'Farshich — Logo Redesign & Branding',
    subtitle: 'Logo Redesign & Brand Identity',
    description:
      'A complete brand identity redesign for Farshich, a premium carpet brand. The Catavalo typeface was selected for its elegant and premium appearance, giving the carpet brand a luxurious, sophisticated, and high-quality identity.',
    coverImage: '/portfolio/farshich/farshich-overview.png',
    images: [
      { src: '/portfolio/farshich/farshich-overview.png', alt: 'Farshich Logo Redesign & Branding Overview' },
      { src: '/portfolio/farshich/farshich-mockups.png', alt: 'Farshich Product Mockups & Tag Assets' },
    ],
    colorSwatches: [
      { hex: '#f9e2cb', name: 'Cream' },
      { hex: '#3f2311', name: 'Walnut' },
      { hex: '#1d1510', name: 'Espresso' },
    ],
    tags: ['Logo Design', 'Branding', 'Typography'],
    font: 'Catavalo',
  },
  {
    id: 'stich',
    category: 'Campaigns',
    title: 'Stitch — Campaign Design',
    subtitle: 'Brand Campaign & Social Media',
    description:
      'A branding and campaign project designed from scratch for Stitch, a clothing brand inspired by the beauty of poetry. The concept blends fashion with storytelling, using elegant visuals, thoughtful typography, and a refined aesthetic to create a timeless and expressive brand identity.',
    coverImage: '/portfolio/stitch/stitch-grid.png',
    images: [
      { src: '/portfolio/stitch/stitch-grid.png', alt: 'Stitch Campaign Visual Grid & Apparel Collection' },
      // { src: '/portfolio/stitch/stitch-intro.png', alt: 'Stitch Campaign Concept & Storytelling' },
    ],
    tags: ['Campaign', 'Brand Identity', 'Social Media', 'Apparel'],
  },
  {
    id: 'posters-food',
    category: 'Posters',
    title: 'Restaurant & Beverage Poster Designs',
    subtitle: 'Food & Beverage Marketing',
    description:
      'Bold and impactful poster designs crafted to command attention, deliver clear and effective communication, and create a memorable visual experience for Ramada Hotel, Barista Cafe, and Vikas brands.',
    coverImage: '/portfolio/posters/pizza-ramada.png',
    images: [
      { src: '/portfolio/posters/pizza-ramada.png', alt: 'Ramada Pizza — Slice into Happiness' },
      { src: '/portfolio/posters/pizza.png', alt: 'Barista Cafe — Cheese Pizza' },
      { src: '/portfolio/posters/pasta.png', alt: 'Ramada — Creamy Pasta Pure Joy' },
      { src: '/portfolio/posters/blue-lagoon.png', alt: 'Barista Cafe — Blue Lagoon' },
      { src: '/portfolio/posters/milkshake.png', alt: 'Vikas — Mango Shake & Chocolate Milkshake' },
      { src: '/portfolio/posters/chocolate.png', alt: 'Vikas — Weekend Special Chocolate' },
      // { src: '/portfolio/posters/posters-food-grid.png', alt: 'Food Posters Collection Overview' },
      // { src: '/portfolio/posters/posters-drinks-grid.png', alt: 'Beverage Posters Collection Overview' },
    ],
    tags: ['Poster Design', 'Food & Beverage', 'Marketing'],
  },
  {
    id: 'carousel',
    category: 'Carousel',
    title: 'Carousel Designs — Jewelry Campaign',
    subtitle: 'Jewelry Brand Visual Campaign',
    description:
      'A series of refined carousel designs for a jewelry brand, combining elegance and storytelling. Each slide tells a part of the brand\'s story — "Where style meets sparkle."',
    coverImage: '/portfolio/carousel/carousel-jewelry.png',
    images: [
      { src: '/portfolio/carousel/carousel-jewelry.png', alt: 'Jewelry Brand Carousel — Where style meets sparkle' },
    ],
    tags: ['Carousel', 'Jewelry', 'Social Media'],
  },
  {
    id: 'packaging',
    category: 'Packaging',
    title: 'Dark Brew — Packaging Design',
    subtitle: 'Coffee Brand Packaging',
    description:
      'Packaging design is more than just creating an attractive exterior — it\'s about communicating a brand\'s identity, building customer trust, and enhancing the overall product experience. Dark Brew coffee packaging combines creativity, functionality, and strategic thinking.',
    coverImage: '/portfolio/packaging/dark-brew-packaging.png',
    images: [
      { src: '/portfolio/packaging/dark-brew-packaging.png', alt: 'Dark Brew Coffee Packaging Mockups & Label Design' },
      // { src: '/portfolio/packaging/packaging-intro.png', alt: 'Packaging Strategy & Brand Identity Concept' },
    ],
    tags: ['Packaging', 'Coffee Brand', 'Print Design'],
  },
];

/* ============================================================
   SECTION COMPONENTS
   ============================================================ */

function HeroSection() {
  return (
    <section id="hero" className={styles.hero}>
      {/* Background "PORTFOLIO" giant text */}
      <div className={styles.heroBgText} aria-hidden="true">
        <span>PORT</span>
        <span className={styles.heroBgTextOutline}>FOLIO</span>
      </div>

      {/* Hero image of Mohammad Anas */}
      <div className={styles.heroImageWrap}>
        <Image
          src="/portfolio/hero/hero-photo.jpeg"
          alt="Mohammad Anas — Graphic Designer & Visual Artist"
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={styles.heroImage}
          priority
        />
        <div className={styles.heroImageGradient} />
      </div>

      {/* Content overlay */}
      <div className={styles.heroContent}>
        <div className={`${styles.heroTopRow} container`}>
          <span className={styles.heroLabel}>Storyteller</span>
          <span className={styles.heroArrow}>→</span>
        </div>

        <div className={`${styles.heroBottom} container`}>
          <div className={styles.heroBottomLeft}>
            <p className={styles.heroRole}>Graphic Designer</p>
          </div>
          <div className={styles.heroBottomCenter}>
            <h1 className={styles.heroName}>
              MOHAMMAD <br /> ANAS
            </h1>
          </div>
          <div className={styles.heroBottomRight}>
            <p className={styles.heroRole}>Visual Artist</p>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className={styles.heroScroll}>
          <div className={styles.scrollLine} />
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section id="about" className={`${styles.about} section`}>
      <div className="container">
        <div className={styles.aboutGrid}>
          {/* Left: Text */}
          <div className={styles.aboutText}>
            {/* <p className="section-eyebrow">Who Am I?</p> */}
            <h2 className={styles.aboutHeading}>
              WHO <br />
              AM I?
            </h2>
            <div className={styles.aboutBody}>
              <p>
                I&apos;m Mohammad Anas, a Graphic Designer and Visual Artist currently pursuing Bachelor of
                Visual Arts (BVA) at Aligarh Muslim University.
              </p>
              <p>
                I specialize in creating impactful visual identities, branding, packaging, social media creatives,
                and marketing campaigns that combine creativity with strategic thinking.
              </p>
              <p>
                Beyond graphic design, I explore content creation, video editing, script writing, cinematography,
                and photography, which help me craft engaging visual stories.
              </p>
              <p>
                I also practice hyperrealistic drawing, sketching, and painting, strengthening my attention to
                detail and artistic approach in every design I create.
              </p>
              <p>
                I believe great design is more than aesthetics — it&apos;s about communicating ideas with clarity,
                purpose, and impact.
              </p>
            </div>
          </div>

          {/* Right: Photo */}
          <div className={styles.aboutImageWrap}>
            <div className={styles.aboutImageFrame}>
              <Image
                src="/portfolio/hero/about-photo.jpeg"
                alt="Mohammad Anas portrait"
                fill
                sizes="(max-width: 768px) 100vw, 45vw"
                className={styles.aboutImage}
              />
              <div className={styles.aboutImageOverlay} />
            </div>
            {/* Decorative elements */}
            <div className={styles.aboutDeco1} />
            <div className={styles.aboutDeco2} />
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillsSection() {
  return (
    <section id="skills" className={`${styles.skills} section`}>
      <div className="container">
        {/* Section header */}
        <div className={styles.skillsHeader}>
          <div>
            <p className={styles.skillsItalic}>The art</p>
            <h2 className={styles.skillsMainHeading}>BEHIND</h2>
            <p className={styles.skillsItalic2}>the design.</p>
          </div>

          <div className={styles.skillsStats}>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>2+</div>
              <div className={styles.statLabel}>
                Months Internship
                <br />
                at SDS Prime
              </div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statNumber}>3+</div>
              <div className={styles.statLabel}>
                Awards
                <br />
                Winner
              </div>
            </div>
          </div>
        </div>

        <div className={`${styles.divider} divider`} />

        {/* Expertise & Software */}
        <div className={styles.skillsGrid}>
          {/* Expertise */}
          <div>
            <h3 className={styles.skillsSubheading}>Expertise</h3>
            <div className={styles.pillsGrid}>
              {expertise.map((item) => (
                <span key={item} className="pill">
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Software */}
          <div>
            <h3 className={styles.skillsSubheading}>Software Proficiency</h3>
            <div className={styles.softwareGrid}>
              {software.map((s) => (
                <div key={s.name} className={styles.softwareCard}>
                  <span className={styles.softwareIcon}>{s.icon}</span>
                  <span className={styles.softwareName}>{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WorksSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightbox, setLightbox] = useState({ open: false, images: [], index: 0 });
  const [expandedProject, setExpandedProject] = useState(null);

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const openLightbox = (images, index = 0) => {
    setLightbox({ open: true, images, index });
  };

  const closeLightbox = () => setLightbox({ open: false, images: [], index: 0 });

  const prevImage = () =>
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index - 1 + prev.images.length) % prev.images.length,
    }));

  const nextImage = () =>
    setLightbox((prev) => ({
      ...prev,
      index: (prev.index + 1) % prev.images.length,
    }));

  return (
    <section id="works" className={`${styles.works} section`}>
      <div className="container">
        {/* Heading */}
        <div className={styles.worksHeader}>
          <p className="section-eyebrow">Portfolio</p>
          <h2 className={styles.worksHeading}>
            <span className={styles.worksHeadingBold}>SAMPLE</span>
            <span className={styles.worksHeadingItalic}> Works.</span>
          </h2>
          <p className={styles.worksSubtext}>
            A curated selection of my creative work across branding, campaigns, posters, and packaging.
          </p>
        </div>

        {/* Category Filter */}
        <div className={styles.filterRow}>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`pill ${activeCategory === cat ? 'pill-active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className={styles.projectsGrid}>
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onOpenLightbox={openLightbox}
              expanded={expandedProject === project.id}
              onToggleExpand={() =>
                setExpandedProject(expandedProject === project.id ? null : project.id)
              }
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox.open && (
        <LightboxModal
          images={lightbox.images}
          currentIndex={lightbox.index}
          onClose={closeLightbox}
          onPrev={prevImage}
          onNext={nextImage}
        />
      )}
    </section>
  );
}

function ProjectCard({ project, index, onOpenLightbox, expanded, onToggleExpand }) {
  return (
    <article className={styles.projectCard} style={{ animationDelay: `${index * 0.1}s` }}>
      {/* Cover Image */}
      <div
        className={styles.projectImageWrap}
        onClick={() => onOpenLightbox(project.images, 0)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === 'Enter' && onOpenLightbox(project.images, 0)}
        aria-label={`View ${project.title} in fullscreen`}
      >
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className={styles.projectImage}
        />
        <div className={styles.projectImageOverlay}>
          <div className={styles.projectZoom}>
            <ZoomIn size={24} />
            <span>View Project</span>
          </div>
        </div>

        {/* Category badge */}
        <span className={styles.projectBadge}>{project.category}</span>
      </div>

      {/* Card body */}
      <div className={styles.projectBody}>
        <div className={styles.projectMeta}>
          <h3 className={styles.projectTitle}>{project.title}</h3>
          <p className={styles.projectSubtitle}>{project.subtitle}</p>
        </div>

        <p className={styles.projectDesc}>{project.description}</p>

        {/* Color swatches for branding projects */}
        {project.colorSwatches && (
          <div className={styles.swatchRow}>
            <span className={styles.swatchLabel}>Color Palette</span>
            <div className={styles.swatches}>
              {project.colorSwatches.map((s) => (
                <div key={s.hex} className={styles.swatchItem}>
                  <div
                    className={styles.swatch}
                    style={{ background: s.hex }}
                    title={s.hex}
                  />
                  <span className={styles.swatchHex}>{s.hex}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Font used */}
        {project.font && (
          <div className={styles.fontBadge}>
            <span className={styles.fontLabel}>Typeface</span>
            <span className={styles.fontName}>{project.font}</span>
          </div>
        )}

        {/* Tags */}
        <div className={styles.tagRow}>
          {project.tags.map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </div>

        {/* Image thumbnails */}
        <div className={styles.thumbRow}>
          {project.images.slice(0, 3).map((img, i) => (
            <button
              key={i}
              className={styles.thumb}
              onClick={() => onOpenLightbox(project.images, i)}
              aria-label={`View image ${i + 1} of ${project.title}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="80px"
                className={styles.thumbImg}
              />
            </button>
          ))}
          {project.images.length > 3 && (
            <button
              className={`${styles.thumb} ${styles.thumbMore}`}
              onClick={() => onOpenLightbox(project.images, 3)}
            >
              +{project.images.length - 3}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

function ContactSection() {
  const [copied, setCopied] = useState(false);
  const email = 'anasmohammad0566@gmail.com';

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = email;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSent, setFormSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:${email}?subject=Portfolio Inquiry from ${formData.name}&body=${encodeURIComponent(
      formData.message
    )}`;
    window.open(mailtoLink, '_blank');
    setFormSent(true);
    setTimeout(() => setFormSent(false), 3000);
  };

  return (
    <section id="contact" className={`${styles.contact} section`}>
      <div className="container">
        <div className={styles.contactGrid}>
          {/* Left: Contact info */}
          <div className={styles.contactInfo}>
            <p className="section-eyebrow">Get In Touch</p>
            <h2 className={styles.contactHeading}>
              LET&apos;S <br />
              COLLABORATE
            </h2>
            <p className={styles.contactSubtext}>
              Have a project in mind? I&apos;d love to hear about it. Whether it&apos;s a full brand identity or a
              single campaign, let&apos;s create something extraordinary together.
            </p>

            {/* Contact links */}
            <div className={styles.contactLinks}>
              {/* Email */}
              <div className={styles.contactItem}>
                <Mail size={18} className={styles.contactIcon} />
                <a href={`mailto:${email}`} className={styles.contactLink}>
                  {email}
                </a>
                <button className={styles.copyBtn} onClick={copyEmail} aria-label="Copy email">
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              {/* LinkedIn */}
              <div className={styles.contactItem}>
                <Link2 size={18} className={styles.contactIcon} />
                <a
                  href="https://www.linkedin.com/in/mohammad-anas-76b25b40a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.contactLink}
                >
                  www.linkedin.com/in/mohammad-anas
                </a>
                <ExternalLink size={12} className={styles.contactExternal} />
              </div>

              {/* Instagram */}
              <div className={styles.contactItem}>
                <AtSign size={18} className={styles.contactIcon} />
                <div className={styles.instagramLinks}>
                  <a
                    href="https://www.instagram.com/anastheticss_"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactLink}
                  >
                    @anastheticss_
                  </a>
                  <span className={styles.contactSep}>/</span>
                  <a
                    href="https://www.instagram.com/anassketchart"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.contactLink}
                  >
                    @anassketchart
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className={styles.contactItem}>
                <MapPin size={18} className={styles.contactIcon} />
                <span className={styles.contactText}>Available Worldwide — Remote & On-site</span>
              </div>
            </div>

            {/* Thank you text bottom right (as in PDF) */}
            <div className={styles.thankYou}>THANK YOU!</div>
          </div>

          {/* Right: Contact Form */}
          <div className={styles.contactFormWrap}>
            <h3 className={styles.formTitle}>Send a Message</h3>
            <form className={styles.form} onSubmit={handleSubmit} suppressHydrationWarning>
              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="contact-name">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  className={styles.formInput}
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  suppressHydrationWarning
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="contact-email">
                  Your Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  className={styles.formInput}
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                  suppressHydrationWarning
                />
              </div>
              <div className={styles.formGroup}>
                <label className={styles.formLabel} htmlFor="contact-message">
                  Your Message
                </label>
                <textarea
                  id="contact-message"
                  className={`${styles.formInput} ${styles.formTextarea}`}
                  placeholder="Tell me about your project..."
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  suppressHydrationWarning
                />
              </div>
              <button type="submit" className={`btn-primary ${styles.formSubmit}`} suppressHydrationWarning>
                {formSent ? (
                  <>
                    <Check size={16} /> Message Sent!
                  </>
                ) : (
                  <>
                    Send Message <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const [year, setYear] = useState('2026');

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerInner}>
          <p className={styles.footerLogo}>Mohammad Anas</p>
          <p className={styles.footerCopy} suppressHydrationWarning>
            © {year} Mohammad Anas. All rights reserved.
          </p>
          <p className={styles.footerRole}>Graphic Designer & Visual Artist</p>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   MARQUEE (rolling skills ticker)
   ============================================================ */
function MarqueeTicker() {
  const items = [
    'Brand Identity',
    '★',
    'Logo Design',
    '★',
    'Campaign Direction',
    '★',
    'Social Media',
    '★',
    'Packaging',
    '★',
    'Art Direction',
    '★',
    'Visual Storytelling',
    '★',
    'Print Design',
    '★',
  ];

  return (
    <div className={styles.marquee}>
      <div className={styles.marqueeTrack}>
        {[...items, ...items].map((item, i) => (
          <span key={i} className={item === '★' ? styles.marqueeStar : styles.marqueeItem}>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   PAGE ROOT
   ============================================================ */
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <MarqueeTicker />
        <div className="divider" />
        <AboutSection />
        <div className="divider" />
        <SkillsSection />
        <div className="divider" />
        <WorksSection />
        <div className="divider" />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
