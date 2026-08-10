import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'

const treatments = [
  {
    id: 'teeth-cleaning',
    title: 'Teeth Cleaning & Scaling',
    category: 'Preventive',
    tagColor: 'bg-green-100 text-green-700',
    img: '/images/treatments/teeth-cleaning.png',
    desc: 'At Sakthi Dental Clinic, we offer advanced, non-surgical gum care using modern LASER technology for precise and effective treatment. Whether you\'re dealing with early signs of gum disease or a more advanced condition, our skilled professionals ensure thorough cleaning to restore gum health. Scaling is advised for moderate cases to remove plaque and tartar buildup, while more severe periodontal issues may require deep cleaning procedures like root planing, supported by LASER treatment.',
  },
  {
    id: 'tooth-filling',
    title: 'Tooth Filling',
    category: 'Restorative',
    tagColor: 'bg-blue-100 text-blue-700',
    img: '/images/treatments/tooth-filling.jpg',
    desc: 'We specialize in restoring smiles through expert tooth filling services. Whether tooth damage is caused by cavities, trauma, or wear from habits like teeth grinding or nail-biting, our team uses high-quality materials and the latest techniques to repair and protect your teeth. We focus on sealing gaps effectively to prevent future decay and ensure long-term oral health.',
  },
  {
    id: 'tooth-extraction',
    title: 'Tooth Extraction',
    category: 'Surgical',
    tagColor: 'bg-red-100 text-red-700',
    img: '/images/treatments/teeth-extraction.png',
    desc: 'When a tooth is beyond repair, Sakthi Dental Clinic ensures that the extraction process is handled with the utmost care and comfort. Our experienced dental team evaluates every option before recommending removal, but when necessary, we perform extractions using gentle techniques to minimize discomfort. We prioritize creating a stress-free environment, explaining each step to our patients.',
  },
  {
    id: 'complete-denture',
    title: 'Artificial Complete Denture',
    category: 'Restorative',
    tagColor: 'bg-blue-100 text-blue-700',
    img: '/images/treatments/complete-denture.png',
    desc: 'We craft high-quality complete dentures to restore both function and aesthetics for patients with missing teeth. Our dentures are designed with precision using durable materials, providing a natural look and a comfortable fit. Whether you\'re replacing several teeth or a full arch, our customized solutions help you regain confidence and improve daily functionality.',
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    category: 'Implantology',
    tagColor: 'bg-purple-100 text-purple-700',
    img: '/images/treatments/implants.png',
    desc: 'Dental implants at Sakthi Dental Clinic offer a modern and reliable solution for replacing missing teeth. Using biocompatible materials like titanium, we securely place artificial roots into the jawbone, creating a stable foundation for prosthetic teeth. Our advanced implant procedures restore both the appearance and strength of your smile, ensuring a natural feel and long-lasting results.',
  },
  {
    id: 'laser-dentistry',
    title: 'Laser Dentistry',
    category: 'Advanced',
    tagColor: 'bg-yellow-100 text-yellow-700',
    img: '/images/treatments/laser-surgery.png',
    desc: 'We utilize advanced laser technology to perform precise, minimally invasive dental treatments. From soft tissue surgeries to gum care, laser procedures offer faster healing, reduced discomfort, and enhanced accuracy. Whether you\'re undergoing gum reshaping or other corrective treatments, our state-of-the-art laser equipment ensures efficient, safe, and comfortable care.',
  },
  {
    id: 'root-canal',
    title: 'Root Canal Therapy',
    category: 'Endodontics',
    tagColor: 'bg-teal-100 text-teal-700',
    img: '/images/treatments/root-canal.png',
    desc: 'When tooth infections reach deep into the pulp, root canal treatment becomes essential. At Sakthi Dental Clinic, we carefully remove infected tissue, clean the area thoroughly, and seal the tooth to prevent future issues. Our focus is on relieving pain, eliminating infection, and preserving your natural tooth structure for long-term dental health.',
  },
  {
    id: 'wisdom-tooth',
    title: 'Wisdom Tooth Extraction',
    category: 'Surgical',
    tagColor: 'bg-red-100 text-red-700',
    img: '/images/treatments/wisdom-teeth.png',
    desc: 'If impacted or problematic, wisdom teeth can cause discomfort and oral health risks. At Sakthi Dental Clinic, we specialize in gentle and effective wisdom tooth removal, using modern techniques and anesthesia options to ensure a smooth, pain-free experience. We also provide comprehensive post-operative care to support quick recovery and lasting comfort.',
  },
  {
    id: 'dental-bridge',
    title: 'Fixed Partial Denture (Bridge)',
    category: 'Restorative',
    tagColor: 'bg-blue-100 text-blue-700',
    img: '/images/treatments/fixed-denture.png',
    desc: 'Our expertly crafted fixed partial dentures offer a secure solution for replacing missing teeth by anchoring prosthetic teeth to adjacent natural teeth or implants. We focus on custom-made dental bridges that restore your smile\'s appearance while improving chewing function and maintaining oral stability.',
  },
  {
    id: 'bleaching',
    title: 'Teeth Whitening (Bleaching)',
    category: 'Cosmetic',
    tagColor: 'bg-amber-100 text-amber-700',
    img: '/images/treatments/bleaching.png',
    desc: 'Brighten your smile with professional teeth whitening services at Sakthi Dental Clinic. We treat both external and internal stains, using safe bleaching agents to lighten your teeth by several shades. Whether addressing discoloration from food, beverages, or age, our whitening treatments restore your smile\'s natural radiance and boost your confidence.',
  },
  {
    id: 'veneers',
    title: 'Veneers',
    category: 'Cosmetic',
    tagColor: 'bg-amber-100 text-amber-700',
    img: '/images/treatments/veneers.jpg',
    desc: 'Transform your smile with dental veneers — thin, custom-made shells designed to cover imperfections such as chips, gaps, or discoloration. At Sakthi Dental Clinic, we offer high-quality veneers that enhance your teeth\'s appearance, giving you a flawless and natural-looking smile.',
  },
  {
    id: 'pediatric',
    title: 'Pediatric Dentistry',
    category: 'Specialized',
    tagColor: 'bg-pink-100 text-pink-700',
    img: '/images/treatments/pediatric.png',
    desc: 'At Sakthi Dental Clinic, we provide gentle and comprehensive dental care for children. Our friendly team creates a welcoming environment, ensuring young patients feel safe and comfortable during their visits. From routine check-ups to preventive treatments, we focus on building healthy dental habits for a lifetime of bright smiles.',
  },
  {
    id: 'flap-surgery',
    title: 'Flap Surgery',
    category: 'Surgical',
    tagColor: 'bg-red-100 text-red-700',
    img: '/images/treatments/flap-surgery.png',
    desc: 'For advanced gum disease, flap surgery may be necessary. Our skilled team performs this procedure by lifting the gum tissue to remove deep-seated plaque and bacteria, then repositioning it for optimal healing. This treatment helps prevent further periodontal issues and supports gum health.',
  },
  {
    id: 'braces',
    title: 'Orthodontic Braces',
    category: 'Orthodontics',
    tagColor: 'bg-indigo-100 text-indigo-700',
    img: '/images/treatments/orthodontic.png',
    desc: 'Correct misaligned teeth with customized orthodontic treatments at Sakthi Dental Clinic. We offer a variety of braces — metal, ceramic, or lingual — to suit your preferences. Our goal is to achieve improved alignment, better bite function, and a confident, harmonious smile.',
  },
  {
    id: 'clear-aligners',
    title: 'Clear Aligners',
    category: 'Orthodontics',
    tagColor: 'bg-indigo-100 text-indigo-700',
    img: '/images/treatments/aligner.png',
    desc: 'For a discreet alternative to traditional braces, Sakthi Dental Clinic offers clear aligners. These transparent, removable trays gradually shift your teeth into perfect alignment, providing comfort and flexibility throughout your orthodontic journey.',
  },
]

export default function TreatmentsPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-20 right-20 w-80 h-80 bg-purple-400/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex items-center gap-2 text-blue-400 text-sm font-medium mb-4">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <ChevronRight size={14} />
            <span className="text-white">Treatments</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Our{' '}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">
              Treatments
            </span>
          </h1>
          <p className="text-blue-200/80 text-lg max-w-xl">
            Comprehensive dental care covering 15+ specialized treatments — all under one roof, delivered by expert doctors.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <span className="bg-white/10 border border-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full">15+ Treatments</span>
            <span className="bg-white/10 border border-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full">9 Specialist Doctors</span>
            <span className="bg-white/10 border border-white/20 text-white text-sm font-medium px-4 py-1.5 rounded-full">Advanced Technology</span>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 15C1200 40 960 0 720 15C480 30 240 0 0 15L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Treatments Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">All Services</p>
            <h2 className="font-display text-3xl font-bold text-gray-900">Explore All Treatments</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {treatments.map((t) => (
              <div
                key={t.id}
                className="group bg-white rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 overflow-hidden"
              >
                <div className="relative h-48 w-full overflow-hidden bg-gray-50">
                  <Image
                    src={t.img}
                    alt={t.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${t.tagColor} shadow-sm`}>
                      {t.category}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-gray-900 group-hover:text-blue-700 transition-colors text-base mb-2">
                    {t.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-3">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-slate-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl font-bold text-gray-900 mb-3">
            Not Sure Which Treatment You Need?
          </h2>
          <p className="text-gray-500 mb-8">
            Book a free consultation with our experts and we&apos;ll help you find the right solution.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-md hover:shadow-blue-300 hover:-translate-y-0.5"
          >
            Fix an Appointment <ChevronRight size={18} />
          </Link>
        </div>
      </section>
    </>
  )
}
