import Link from 'next/link'
import Image from 'next/image'
import { MapPin, Mail, Phone, Clock, Instagram, Facebook, Youtube } from 'lucide-react'

const treatments = [
  'Teeth Cleaning & Scaling',
  'Tooth Filling',
  'Tooth Extraction',
  'Dental Implants',
  'Orthodontic Braces',
  'Clear Aligners',
  'Root Canal Therapy',
  'Teeth Whitening',
  'Veneers',
  'Pediatric Dentistry',
]

const quickLinks = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about' },
  { label: 'Treatments', href: '/treatments' },
  { label: 'FAQs', href: '/faqs' },
  { label: 'Contact', href: '/contact' },
  { label: 'Privacy Policy', href: '/privacy-policy' },
]

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Top accent */}
      <div className="h-1 bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-12 h-12 flex-shrink-0 bg-white rounded-xl p-1">
                <Image
                  src="/images/logo.png"
                  alt="Sakthi Dental Clinic"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div>
                <p className="font-bold text-white text-sm">Sakthi Dental Clinic</p>
                <p className="text-xs text-blue-400">Hosur, Tamil Nadu</p>
              </div>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Providing compassionate, expert-led dental care for women, children & families since 2004.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-pink-600 flex items-center justify-center transition-colors" aria-label="Instagram">
                <Instagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-blue-700 flex items-center justify-center transition-colors" aria-label="Facebook">
                <Facebook size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-lg bg-gray-800 hover:bg-red-600 flex items-center justify-center transition-colors" aria-label="YouTube">
                <Youtube size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-blue-400 transition-colors hover:underline">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Treatments */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Our Services</h3>
            <ul className="space-y-2">
              {treatments.map((t) => (
                <li key={t}>
                  <Link href="/treatments" className="text-sm text-gray-400 hover:text-blue-400 transition-colors hover:underline">
                    {t}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wider">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">B2/8, SBM Layout, Anthivadi, Hosur, Tamil Nadu 635109, India</span>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <a href="mailto:info@sakthidentalclinic.in" className="text-sm text-gray-400 hover:text-blue-400 transition-colors">
                  info@sakthidentalclinic.in
                </a>
              </li>
              <li className="flex gap-3">
                <Phone size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-gray-400">
                  <p>+91 9862890897</p>
                  <p>+91 9363298118</p>
                </div>
              </li>
              <li className="flex gap-3">
                <Clock size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-400">
                  Sun–Sat: <span className="text-white font-semibold">9 AM – 7 PM</span>
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Sakthi Dental Clinic. All rights reserved.
          </p>
          <div className="flex gap-4">
            <Link href="/privacy-policy" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Privacy Policy</Link>
            <Link href="/contact" className="text-xs text-gray-500 hover:text-gray-300 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
