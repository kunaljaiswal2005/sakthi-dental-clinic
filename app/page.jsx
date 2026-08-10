import Link from 'next/link'
import Image from 'next/image'
import {
  CheckCircle, Star, MapPin, Clock, Car, Accessibility,
  Bus, Shield, Users, Zap, Heart, ChevronRight, Phone,
  Stethoscope, Smile, Activity
} from 'lucide-react'

const treatments = [
  {
    title: 'Tooth Extraction',
    desc: 'Safe and painless removal of impacted or decayed teeth.',
    img: '/images/treatments/teeth-extraction.png',
  },
  {
    title: 'Artificial Complete Denture',
    desc: 'Full mouth replacement to restore confidence and function.',
    img: '/images/treatments/complete-denture.png',
  },
  {
    title: 'Tooth Filling',
    desc: 'Composite fillings for cavity treatment and tooth restoration.',
    img: '/images/treatments/tooth-filling.jpg',
  },
  {
    title: 'Teeth Cleaning & Scaling',
    desc: 'Preventive care to remove plaque and protect gums.',
    img: '/images/treatments/teeth-cleaning.png',
  },
  {
    title: 'Bleaching',
    desc: 'Cosmetic whitening treatments for a brighter smile.',
    img: '/images/treatments/bleaching.png',
  },
  {
    title: 'Orthodontic Treatment',
    desc: 'Braces and aligners to straighten and align teeth.',
    img: '/images/treatments/orthodontic.png',
  },
]

const reasons = [
  {
    icon: <Stethoscope size={22} />,
    title: 'All-in-One Care',
    desc: 'From general dentistry to specialized treatments, everything under one roof.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: <Users size={22} />,
    title: 'Experienced Doctors',
    desc: 'Our dentists are professionally trained and committed to personalized patient care.',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: <Heart size={22} />,
    title: 'Patient-Centric Approach',
    desc: 'We prioritize comfort, safety, and transparency in every treatment we offer.',
    color: 'bg-rose-50 text-rose-500',
  },
  {
    icon: <Zap size={22} />,
    title: 'Technology-Driven Services',
    desc: 'Modern tools and equipment ensure precision and safety.',
    color: 'bg-amber-50 text-amber-600',
  },
]

const testimonials = [
  {
    name: 'Manisha M',
    text: 'The doctors are extremely kind and attentive. My braces treatment is progressing really well.',
    rating: 5,
    avatar: 'M',
    avatarBg: 'bg-pink-500',
  },
  {
    name: 'Mr. Arun Kumar',
    text: "I got my teeth cleaned and whitened here, and the results were amazing. The staff is so humble and professional. I've recommended Sakthi Dental Clinic to my entire family.",
    rating: 5,
    avatar: 'A',
    avatarBg: 'bg-blue-600',
  },
  {
    name: 'Mrs. Revathi S.',
    text: 'Their attention to detail is outstanding. My daughter needed braces and the entire process from consultation to regular follow ups has been so smooth. Really grateful for their care.',
    rating: 5,
    avatar: 'R',
    avatarBg: 'bg-purple-600',
  },
]

const amenities = [
  { img: '/images/amenities/city-center.png', label: 'Convenient Central Location', color: 'text-blue-600 bg-blue-50' },
  { img: '/images/amenities/parking.png', label: 'Hassle-Free Parking', color: 'text-green-600 bg-green-50' },
  { img: '/images/amenities/doctors.png', label: 'Doctors Available Daily (9 AM – 9 PM)', color: 'text-purple-600 bg-purple-50' },
  { img: '/images/amenities/pickup.png', label: 'Pickup & Drop-Off Support', color: 'text-amber-600 bg-amber-50' },
  { img: '/images/amenities/wheelchair.png', label: 'Wheelchair Access', color: 'text-rose-600 bg-rose-50' },
]

const banners = [
  '/images/banners/banner1.jpg',
  '/images/banners/banner2.jpg',
  '/images/banners/banner3.jpg',
]

export default function HomePage() {
  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-950 to-blue-900 pt-20">
        {/* Background banner image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/banners/banner1.jpg"
            alt="Sakthi Dental Clinic"
            fill
            className="object-cover opacity-20"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900/80 via-blue-950/70 to-blue-900/80" />
        </div>

        {/* Background blobs */}
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl animate-pulse z-0" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-purple-500/15 rounded-full blur-3xl animate-pulse z-0" style={{ animationDelay: '1s' }} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-semibold px-4 py-2 rounded-full mb-6 backdrop-blur-sm">
              <Activity size={13} />
              Hosur&apos;s Trusted Dental Care Since 2004
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Specialized Dental Care for{' '}
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">
                Women, Children
              </span>{' '}
              &amp; Families
            </h1>
            <p className="text-blue-200/80 text-lg leading-relaxed mb-8 max-w-xl">
              Experience compassionate, expert-led dental services tailored to your needs — all in a modern and welcoming environment.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-blue-500 hover:bg-blue-400 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-200 shadow-xl shadow-blue-900/50 hover:-translate-y-1 text-base"
              >
                Fix an Appointment
                <ChevronRight size={18} />
              </Link>
              <a
                href="tel:+919862890897"
                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-200 border border-white/20 backdrop-blur-sm text-base"
              >
                <Phone size={18} />
                Emergency Support
              </a>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8">
              {[
                { value: '20+', label: 'Years Experience' },
                { value: '9', label: 'Expert Doctors' },
                { value: '16+', label: 'Treatments' },
                { value: '5000+', label: 'Happy Patients' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-bold text-white font-display">{stat.value}</p>
                  <p className="text-blue-300/70 text-sm">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating badge */}
        <div className="absolute bottom-10 right-6 lg:right-20 hidden md:flex flex-col items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-5 text-white shadow-xl z-10">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={14} fill="currentColor" className="text-amber-400" />
            ))}
          </div>
          <p className="text-sm font-semibold">Rated 5★ by patients</p>
          <p className="text-blue-300/70 text-xs">Hosur&apos;s #1 Dental Clinic</p>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L1440 60L1440 20C1200 60 960 0 720 20C480 40 240 0 0 20L0 60Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* ═══ ASSURANCE BANNER ═══ */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-700 py-10">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Shield size={32} className="text-blue-200" />
            <div>
              <p className="text-white text-2xl font-bold font-display">You are always in safe hands.</p>
              <p className="text-blue-100 text-base mt-1">We are ready to help, anytime.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ BANNER SHOWCASE ═══ */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {banners.map((src, i) => (
              <div key={i} className="relative h-56 rounded-2xl overflow-hidden shadow-md">
                <Image
                  src={src}
                  alt={`Sakthi Dental Clinic - Banner ${i + 1}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WHY CHOOSE US ═══ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">Why Choose Us</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">
              The Sakthi Dental Difference
            </h2>
            <p className="mt-3 text-gray-500 max-w-xl mx-auto">
              We go beyond just treating teeth — we build lasting relationships built on trust, comfort, and clinical excellence.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reasons.map((r) => (
              <div
                key={r.title}
                className="group p-6 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 bg-white"
              >
                <div className={`w-12 h-12 rounded-xl ${r.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  {r.icon}
                </div>
                <h3 className="font-semibold text-gray-900 mb-2 text-base">{r.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ TREATMENTS ═══ */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">What We Offer</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">Explore Our Services</h2>
            <p className="mt-3 text-gray-500 max-w-xl mx-auto">
              Comprehensive dental solutions under one roof, delivered with precision and care.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {treatments.map((t) => (
              <div
                key={t.title}
                className="group bg-white rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
              >
                <div className="relative h-44 w-full overflow-hidden">
                  <Image
                    src={t.img}
                    alt={t.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-blue-700 transition-colors">{t.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link
              href="/treatments"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-2xl transition-all duration-200 shadow-md hover:shadow-blue-300 hover:-translate-y-0.5"
            >
              View Full List of Treatments
              <ChevronRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="py-20 bg-gradient-to-br from-blue-950 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-0 w-96 h-96 bg-blue-400 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-400 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-14">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-widest mb-2">Patient Stories</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">What Our Patients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-6 hover:bg-white/15 transition-all duration-300"
              >
                <div className="flex mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" className="text-amber-400" />
                  ))}
                </div>
                <p className="text-blue-100/90 text-sm leading-relaxed mb-5 italic">
                  &ldquo;{t.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full ${t.avatarBg} flex items-center justify-center text-white font-semibold text-sm`}>
                    {t.avatar}
                  </div>
                  <span className="text-white font-medium text-sm">{t.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ AMENITIES ═══ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">Our Facilities</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
                Clinic Facilities
              </h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                We&apos;ve designed our clinic to be accessible and comfortable for everyone — from your first visit to your last check-up.
              </p>
              <div className="space-y-4">
                {amenities.map((a) => (
                  <div key={a.label} className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${a.color} flex items-center justify-center flex-shrink-0 p-2`}>
                      <div className="relative w-full h-full">
                        <Image
                          src={a.img}
                          alt={a.label}
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>
                    <span className="text-gray-700 font-medium text-sm">{a.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Card */}
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-3xl p-8 text-white text-center shadow-2xl">
              <Smile size={48} className="mx-auto mb-4 text-blue-200" />
              <h3 className="font-display text-2xl font-bold mb-3">Ready for a Brighter Smile?</h3>
              <p className="text-blue-100/90 mb-6 text-sm leading-relaxed">
                Book your appointment today and experience the Sakthi difference — expert care, modern technology, and a warm welcome.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-8 py-4 rounded-2xl hover:bg-blue-50 transition-all duration-200 shadow-md hover:-translate-y-0.5"
              >
                Fix an Appointment
                <ChevronRight size={18} />
              </Link>
              <div className="mt-6 pt-6 border-t border-blue-500/50">
                <p className="text-blue-200 text-sm">
                  Or call us directly at{' '}
                  <a href="tel:+919862890897" className="text-white font-semibold underline">
                    +91 98628 90897
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ DOCTOR PREVIEW ═══ */}
      <section className="py-16 bg-slate-50 border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">Our Expert Team</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
            Led by Dr. Anupriya &amp; Her Team of Specialists
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto mb-6 text-sm">
            With 9 specialist doctors covering every domain of dentistry, you&apos;re in the best hands.
          </p>
          <Link
            href="/about"
            className="inline-flex items-center gap-2 text-blue-600 font-semibold hover:text-blue-800 transition-colors text-sm"
          >
            Meet Our Team <ChevronRight size={16} />
          </Link>
        </div>
      </section>
    </>
  )
}
