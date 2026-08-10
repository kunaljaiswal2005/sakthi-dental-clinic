'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ChevronRight, ChevronDown, ChevronUp } from 'lucide-react'

const faqs = [
  {
    q: 'Can medication completely relieve tooth pain?',
    a: 'Not entirely. While medications may offer short-term relief, long-lasting relief requires identifying and treating the root cause of the pain through professional dental care.',
    category: 'General',
  },
  {
    q: 'Does teeth scaling cause enamel damage, sensitivity, or gaps between teeth?',
    a: 'No. Scaling safely removes plaque and tartar from teeth and below the gum line. It doesn\'t damage enamel or create gaps. Some temporary sensitivity may occur, but it usually subsides as gums heal and reattach to the teeth.',
    category: 'Preventive',
  },
  {
    q: 'Can fluorosis stains be removed through scaling?',
    a: 'Scaling can remove surface (extrinsic) stains but not fluorosis, which is an internal (intrinsic) stain. Fluorosis may require treatments like bleaching, veneers, or crowns for cosmetic improvement.',
    category: 'Cosmetic',
  },
  {
    q: 'Can painful teeth be treated with fillings?',
    a: 'Not always. If the cavity has reached the pulp, the innermost layer of the tooth, simple filling won\'t help. In such cases, root canal treatment or tooth extraction might be necessary. Fillings are effective only when the damage is limited to the outer layers (enamel and dentin).',
    category: 'Restorative',
  },
  {
    q: 'Is placing a cap or crown necessary after root canal treatment (RCT)?',
    a: 'Yes. A crown is recommended after RCT to protect the treated tooth, which may be weaker due to decay. It prevents fractures and adds durability, especially during chewing.',
    category: 'Endodontics',
  },
  {
    q: 'Can milk teeth need root canal treatment (RCT)?',
    a: 'Yes. If a milk tooth has a deep cavity and is likely to remain in the mouth for some time, an RCT can preserve it and prevent infection or early loss.',
    category: 'Pediatric',
  },
  {
    q: 'How can I maintain good oral hygiene?',
    a: 'Brush your teeth twice daily with proper technique, rinse after meals, floss regularly, and schedule routine check-ups with your dentist to maintain healthy teeth and gums.',
    category: 'General',
  },
  {
    q: 'What is the best age to get braces?',
    a: 'Braces are most effective between ages 12 and 14, when the jaw and teeth are still developing. However, some cases may benefit from earlier intervention depending on the condition.',
    category: 'Orthodontics',
  },
  {
    q: 'Do all wisdom teeth need to be removed?',
    a: 'No. Wisdom teeth only require removal if they are impacted, infected, or causing pain due to crowding or damage to adjacent teeth.',
    category: 'Surgical',
  },
  {
    q: 'Is it important to replace missing teeth after extraction?',
    a: 'Yes. Replacing extracted teeth helps maintain proper bite alignment and prevents adjacent teeth from shifting, which can affect chewing and overall oral function.',
    category: 'Restorative',
  },
  {
    q: 'What are the benefits of dental implants?',
    a: 'Dental implants restore both the appearance and functionality of missing teeth. They provide a stable, natural-looking solution that can improve confidence and overall quality of life.',
    category: 'Implantology',
  },
  {
    q: 'Which type of toothbrush and toothpaste should I use?',
    a: 'Use a soft or medium-bristled toothbrush with a small head for better reach. Choose a non-abrasive fluoride toothpaste and replace your toothbrush every three months for optimal hygiene.',
    category: 'General',
  },
  {
    q: 'What causes tooth sensitivity?',
    a: 'Tooth sensitivity can result from enamel wear (due to attrition or abrasion), tooth decay, exposed tooth roots, or hairline cracks in the teeth.',
    category: 'General',
  },
  {
    q: 'How often should I see a dentist?',
    a: 'Visiting your dentist every six months is recommended for routine check-ups, professional cleaning, and preventive care to maintain good oral health.',
    category: 'Preventive',
  },
]

const categoryColors = {
  General: 'bg-gray-100 text-gray-700',
  Preventive: 'bg-green-100 text-green-700',
  Cosmetic: 'bg-amber-100 text-amber-700',
  Restorative: 'bg-blue-100 text-blue-700',
  Endodontics: 'bg-teal-100 text-teal-700',
  Pediatric: 'bg-pink-100 text-pink-700',
  Orthodontics: 'bg-indigo-100 text-indigo-700',
  Surgical: 'bg-red-100 text-red-700',
  Implantology: 'bg-purple-100 text-purple-700',
}

function FAQItem({ faq, index }) {
  const [open, setOpen] = useState(false)

  return (
    <div
      className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
        open ? 'border-blue-200 shadow-md' : 'border-gray-100 hover:border-gray-200'
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start gap-4 p-6 text-left bg-white hover:bg-blue-50/30 transition-colors"
      >
        <span className="w-7 h-7 rounded-full bg-blue-600 text-white text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
          {index + 1}
        </span>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${categoryColors[faq.category] || 'bg-gray-100 text-gray-700'}`}>
              {faq.category}
            </span>
          </div>
          <h3 className="font-semibold text-gray-900 text-base leading-snug">{faq.q}</h3>
        </div>
        <div className="flex-shrink-0 text-blue-600 mt-0.5">
          {open ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </div>
      </button>

      <div
        className={`transition-all duration-300 overflow-hidden ${open ? 'max-h-96' : 'max-h-0'}`}
      >
        <div className="px-6 pb-6 bg-white">
          <div className="pl-11">
            <p className="text-gray-600 leading-relaxed text-sm border-l-2 border-blue-200 pl-4">
              {faq.a}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function FAQsPage() {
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
            <span className="text-white">FAQs</span>
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white mb-4">
            Frequently Asked{' '}
            <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-blue-300 to-purple-300">
              Questions
            </span>
          </h1>
          <p className="text-blue-200/80 text-lg max-w-xl">
            Find answers to common dental care questions. Can&apos;t find what you&apos;re looking for? Contact us directly.
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 40L1440 40L1440 15C1200 40 960 0 720 15C480 30 240 0 0 15L0 40Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* FAQ List */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-blue-600 text-sm font-semibold uppercase tracking-widest mb-2">Got Questions?</p>
            <h2 className="font-display text-3xl font-bold text-gray-900">We Have Answers</h2>
            <p className="mt-2 text-gray-500 text-sm">Click on any question to expand the answer.</p>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Still have questions CTA */}
      <section className="py-16 bg-slate-50 border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl font-bold text-gray-900 mb-3">Still Have Questions?</h2>
          <p className="text-gray-500 mb-8">
            Our team is always happy to help. Reach out to us anytime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-md hover:shadow-blue-300 hover:-translate-y-0.5"
            >
              Contact Us <ChevronRight size={18} />
            </Link>
            <a
              href="tel:+919862890897"
              className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-blue-300 text-gray-700 font-semibold px-8 py-4 rounded-2xl transition-all hover:shadow-sm"
            >
              Call +91 98628 90897
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
