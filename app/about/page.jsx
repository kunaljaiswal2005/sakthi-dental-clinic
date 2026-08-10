import Link from 'next/link'
import { ChevronRight, Award, Heart, Stethoscope, Users } from 'lucide-react'

const team = [
  { name: 'Dr. Anupriya', role: 'Founder & Chief Dentist', specialty: 'General & Restorative Dentistry', exp: '20+ years', avatar: 'A' },
  { name: 'Dr. Ananya Iyer', role: 'Prosthodontist', specialty: 'Dentures, Bridges & Crowns', exp: '12+ years', avatar: 'AI' },
  { name: 'Dr. Meera Subramanian', role: 'Endodontist', specialty: 'Root Canal & Pulp Therapy', exp: '10+ years', avatar: 'MS' },
  { name: 'Dr. Arvind Kumar', role: 'Dental Surgeon', specialty: 'Oral Surgery & Extractions', exp: '8+ years', avatar: 'AK' },
  { name: 'Dr. Sneha N', role: 'Orthodontist', specialty: 'Braces & Aligners', exp: '7+ years', avatar: 'SN' },
  { name: 'Dr. Srinivas Rohit Ramanujam', role: 'Implantologist', specialty: 'Dental Implants', exp: '9+ years', avatar: 'SR' },
  { name: 'Dr. Balu', role: 'Laser Surgeon', specialty: 'Laser Dentistry & Gum Care', exp: '8+ years', avatar: 'B' },
  { name: 'Dr. Vikram Raj Kishore', role: 'Aligners Partner', specialty: 'Clear Aligners & Orthodontics', exp: '6+ years', avatar: 'VK' },
  { name: 'Dr. Ajay Jumar', role: 'Oral & Maxillofacial Surgeon', specialty: 'Complex Oral Surgery', exp: '11+ years', avatar: 'AJ' },
]

const avatarColors = [
  'bg-blue-600', 'bg-purple-600', 'bg-rose-500', 'bg-teal-600',
  'bg-amber-600', 'bg-indigo-600', 'bg-green-600', 'bg-pink-600', 'bg-cyan-600',
]

const milestones = [
  { year: '2000', event: 'Dr. Anupriya graduates and begins her dental career' },
  { year: '2000–2004', event: '6 impactful years at Mathura Clinic, refining clinical skills' },
  { year: '2004', event: 'Sakthi Dental Clinic founded in Hosur with a vision for accessible care' },
  { year: '2010+', event: 'Dental consultant at Chandara Hospital Primary Health Center' },
  { year: 'Today', event: '20+ years of excellence, 9 specialists, serving thousands of patients' },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-blue-400 text-sm font-medium mb-4">
              <Link href="/" className="hover:text-white transition-colors">Home</Link>
              <ChevronRight size={14} />
              <span className="text-white">About Us</span>
            </div>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
              Get to Know{' '}
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">
                Dr. Anupriya
              </span>
            </h1>
            <p className="text-blue-200/80 text-lg leading-relaxed">
              Your Trusted Partner in Dental Care. Bringing over 20 years of expertise as a leading figure in modern dentistry at Hosur.
            </p>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 15C1200 40 960 0 720 15C480 30 240 0 0 15L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Doctor Profile */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Avatar placeholder */}
            <div className="flex justify-center">
              <div className="relative">
                <div className="w-72 h-72 rounded-3xl bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center shadow-2xl">
                  <div className="w-48 h-48 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-800 flex items-center justify-center">
                    <span className="text-white font-display font-bold text-7xl">A</span>
                  </div>
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl shadow-lg p-4 border border-gray-100">
                  <p className="text-2xl font-bold text-blue-700 font-display">20+</p>
                  <p className="text-xs text-gray-500 font-medium">Years of Excellence</p>
                </div>
                <div className="absolute -top-4 -left-4 bg-blue-600 rounded-2xl shadow-lg p-4 text-white">
                  <Award size={24} />
                </div>
              </div>
            </div>

            <div>
              <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">Meet the Founder</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Dr. Anupriya</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Bringing over 20 years of expertise, Dr. Anupriya stands as a leading figure in modern dentistry at Hosur. She began her professional journey after graduating in 2000. Her passion for delivering exceptional dental care was further nurtured during six impactful years at Mathura Clinic, where she refined her clinical skills and deepened her commitment to patient wellbeing.
              </p>
              <p className="text-gray-600 leading-relaxed mb-6">
                In 2004, Dr. Anupriya established Sakthi Dental Clinic in Hosur with a clear vision to make high-quality dental care accessible to all. Her dedication extends beyond private practice, reflected in her long-standing service with the Primary Health Center at Chandara Hospital, where she has been a trusted dental consultant for over a decade.
              </p>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {[
                  { icon: <Stethoscope size={18} />, label: 'General Dentistry', color: 'text-blue-600 bg-blue-50' },
                  { icon: <Heart size={18} />, label: 'Patient Care', color: 'text-rose-500 bg-rose-50' },
                  { icon: <Award size={18} />, label: 'BDS Graduate 2000', color: 'text-purple-600 bg-purple-50' },
                  { icon: <Users size={18} />, label: '5000+ Patients', color: 'text-teal-600 bg-teal-50' },
                ].map((item) => (
                  <div key={item.label} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl ${item.color} text-sm font-medium`}>
                    {item.icon}
                    {item.label}
                  </div>
                ))}
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 shadow-md hover:shadow-blue-300 text-sm"
              >
                Book a Consultation <ChevronRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">Our Purpose</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">Vision &amp; Mission</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center mb-5">
                <Heart size={22} className="text-white" />
              </div>
              <h3 className="font-display text-xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed text-sm">
                To redefine oral healthcare by delivering personalized, compassionate, and advanced dental services. We are committed to creating a welcoming environment where patients feel comfortable and confident in taking charge of their dental health. By integrating state-of-the-art technology with patient-centric care, we ensure that every treatment enhances not only your smile but also your overall well-being.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white shadow-md">
              <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center mb-5">
                <Award size={22} className="text-white" />
              </div>
              <h3 className="font-display text-xl font-bold mb-4">Our Vision</h3>
              <p className="text-blue-100/90 leading-relaxed text-sm">
                To be a leading force in modern dentistry, known for setting new standards in patient care, innovation, and community engagement. We believe that building trust, encouraging preventive practices, and fostering a culture of excellence are key to making a lasting impact. We aspire to deliver exceptional dental outcomes and contribute positively to the community through awareness initiatives and outreach programs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">Our Journey</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">Two Decades of Excellence</h2>
          </div>
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-blue-100" />
            <div className="space-y-8">
              {milestones.map((m, i) => (
                <div key={i} className="flex gap-6 relative">
                  <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center flex-shrink-0 z-10 shadow-md">
                    <span className="text-white text-xs font-bold">{i + 1}</span>
                  </div>
                  <div className="flex-1 bg-slate-50 rounded-2xl p-5 border border-gray-100 hover:border-blue-200 hover:shadow-sm transition-all">
                    <p className="text-blue-600 font-bold text-sm mb-1">{m.year}</p>
                    <p className="text-gray-700 text-sm leading-relaxed">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">The Team</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900">Our Expert Doctors</h2>
            <p className="mt-3 text-gray-500 max-w-xl mx-auto text-sm">
              9 specialist doctors, one shared commitment — your healthiest smile.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map((doc, i) => (
              <div
                key={doc.name}
                className="bg-white rounded-2xl p-6 border border-gray-100 hover:border-blue-200 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 flex gap-4"
              >
                <div
                  className={`w-14 h-14 rounded-2xl ${avatarColors[i % avatarColors.length]} flex items-center justify-center flex-shrink-0 text-white font-bold text-sm`}
                >
                  {doc.avatar}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 text-sm mb-0.5">{doc.name}</h3>
                  <p className="text-blue-600 text-xs font-medium mb-1">{doc.role}</p>
                  <p className="text-gray-500 text-xs">{doc.specialty}</p>
                  <span className="inline-block mt-2 text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                    {doc.exp}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold text-white mb-4">
            Ready to Experience the Sakthi Difference?
          </h2>
          <p className="text-blue-100/90 mb-8">
            Join thousands of happy patients who trust us with their smiles.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-white text-blue-700 font-bold px-8 py-4 rounded-2xl hover:bg-blue-50 transition-all duration-200 shadow-lg hover:-translate-y-0.5"
          >
            Fix an Appointment <ChevronRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
