import { useState, useRef, useEffect } from 'react';
import {
  FileText,
  X,
  Menu,
  CheckCircle,
  Star,
  Phone,
  Mail,
} from 'lucide-react';

export default function LandingPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const contactFormRef = useRef(null);
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToSection = (ref) => {
    ref?.current?.scrollIntoView({
      behavior: 'smooth',
    });
    setIsMenuOpen(false);
  };
  return (
    <div className="bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700;800&family=Montserrat:wght@600;700;800&family=Inter:wght@400;500;600&display=swap');

        * {
          font-family: 'Inter', sans-serif;
        }

        h1, h2, h3 {
          font-family: 'Montserrat', sans-serif;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(60px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(212, 175, 55, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(212, 175, 55, 0.6);
          }
        }

        @keyframes pulse {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
        }

        .animate-fade-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-fade-in {
          animation: fadeIn 0.8s ease-out forwards;
        }

        .animate-slide-left {
          animation: slideInLeft 0.8s ease-out forwards;
        }

        .animate-slide-right {
          animation: slideInRight 0.8s ease-out forwards;
        }

        .btn-gold {
          background: linear-gradient(135deg, #D4AF37 0%, #B8960F 100%);
          box-shadow: 0 10px 30px rgba(212, 175, 55, 0.2);
          transition: all 0.3s ease;
        }

        .btn-gold:hover {
          box-shadow: 0 15px 50px rgba(212, 175, 55, 0.5);
          transform: translateY(-2px);
        }

        .btn-gold:active {
          transform: translateY(0);
        }

        .service-card {
          transition: all 0.3s ease;
          border: 2px solid transparent;
        }

        .service-card:hover {
          transform: translateY(-8px);
          border-color: #D4AF37;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
        }

        .testimonial-card {
          transition: all 0.3s ease;
        }

        .testimonial-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0, 0, 0, 0.08);
        }

        .section-header {
          position: relative;
          display: inline-block;
        }

        .section-header::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 0;
          width: 60px;
          height: 4px;
          background: linear-gradient(90deg, #D4AF37, #ADD8E6);
          border-radius: 2px;
        }

        .trust-icon {
          color: #D4AF37;
        }
      `}</style>
      <nav className="fixed top-0 left-0 right-0 bg-black text-white z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center">
              <FileText size={24} className="text-black" />
            </div>
            <span className="text-xl font-bold font-montserrat">
              Nicholle B.
            </span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#services" className="hover:text-yellow-500 transition">
              Services
            </a>
            <a
              href="#how-it-works"
              className="hover:text-yellow-500 transition"
            >
              How It Works
            </a>
            <a href="#why-choose" className="hover:text-yellow-500 transition">
              Why Choose
            </a>
            <a
              href="#testimonials"
              className="hover:text-yellow-500 transition"
            >
              Reviews
            </a>
            <a href="#contact" className="hover:text-yellow-500 transition">
              Contact
            </a>
          </div>
          <button
            onClick={() =>
              (window.location.href = 'mailto:msbuffong@gmail.com')
            }
            className="hidden md:block btn-gold px-6 py-2 rounded-lg text-black font-semibold"
          >
            Book Consultation
          </button>
          <button
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        {isMenuOpen && (
          <div className="md:hidden bg-gray-900 px-6 py-4 border-t border-gray-800">
            <div className="flex flex-col gap-4">
              <a
                href="#services"
                className="hover:text-yellow-500 transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </a>
              <a
                href="#how-it-works"
                className="hover:text-yellow-500 transition"
                onClick={() => setIsMenuOpen(false)}
              >
                How It Works
              </a>
              <a
                href="#why-choose"
                className="hover:text-yellow-500 transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Why Choose
              </a>
              <a
                href="#testimonials"
                className="hover:text-yellow-500 transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Reviews
              </a>
              <a
                href="#contact"
                className="hover:text-yellow-500 transition"
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </a>
              <button
                onClick={() =>
                  (window.location.href = 'mailto:msbuffong@gmail.com')
                }
                className="btn-gold px-4 py-2 rounded-lg text-black font-semibold w-full"
              >
                Book Consultation
              </button>
            </div>
          </div>
        )}
      </nav>
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-0 overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-yellow-500 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-300 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center md:min-h-[600px]">
            <div className="animate-slide-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
                Your Trusted Partner for Tax, Notary, Credit, and Bookkeeping
                Services
              </h1>
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Expert support to simplify your finances and maximize your
                results.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <button
                  onClick={() =>
                    (window.location.href = 'mailto:msbuffong@gmail.com')
                  }
                  className="btn-gold px-8 py-4 rounded-lg text-black font-semibold text-lg"
                >
                  Book Your Consultation
                </button>
                <button className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white hover:text-black transition">
                  View Services
                </button>
              </div>
              <p className="text-sm text-gray-400 flex gap-4 items-center">
                <span className="text-yellow-500">✓</span>
                {' Secure \u2022 Accurate \u2022 Professional'}
              </p>
            </div>
            <div className="animate-slide-right hidden md:block">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-yellow-500 via-transparent to-blue-300 rounded-2xl opacity-20" />
                <img
                  src="/images/e1714dc1.jpg"
                  alt="Nicholle Buffong"
                  className="relative rounded-2xl w-full h-auto object-cover shadow-2xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="bg-white border-b-2 border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {[
              {
                icon: '\u{1F512}',
                text: 'Secure Filing',
              },
              {
                icon: '\u{1F91D}',
                text: 'Confidential',
              },
              {
                icon: '\u2713',
                text: 'IRS-Compliant',
              },
              {
                icon: '\u2B50',
                text: 'Trusted Professional',
              },
            ].map((badge, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl mb-2">{badge.icon}</div>
                <p className="font-semibold text-gray-800">{badge.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="services" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="section-header text-4xl md:text-5xl font-bold text-black mb-4 justify-center">
              Our Services
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Comprehensive financial solutions tailored to your needs
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Tax Preparation',
                description:
                  'Accurate individual and business filings with expert guidance',
                icon: '\u{1F4CB}',
              },
              {
                title: 'Notary Services',
                description:
                  'Professional and reliable notarization for all your documents',
                icon: '\u{1F50F}',
              },
              {
                title: 'Credit Repair',
                description:
                  'Guidance and support to improve your credit score',
                icon: '\u{1F4C8}',
              },
              {
                title: 'Bookkeeping',
                description:
                  'Organized financial records for individuals and businesses',
                icon: '\u{1F4CA}',
              },
            ].map((service, i) => (
              <div
                key={i}
                className="service-card bg-gray-50 p-8 rounded-xl border-2 border-gray-100 cursor-pointer"
                style={{
                  animation: `fadeInUp 0.8s ease-out ${i * 0.15}s both`,
                }}
              >
                <div className="text-5xl mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-black mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="how-it-works" className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="section-header text-4xl md:text-5xl font-bold text-black mb-4 justify-center">
              How It Works
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Schedule Your Consultation',
                description:
                  "Book a time that works best for you. We'll discuss your specific financial needs.",
              },
              {
                step: '02',
                title: 'Provide Your Information',
                description:
                  'Share the necessary documents and details with our secure, confidential system.',
              },
              {
                step: '03',
                title: 'Get Expert Support',
                description:
                  'File, notarize, or manage your finances with confidence and professional guidance.',
              },
            ].map((item, i) => (
              <div
                key={i}
                className="text-center"
                style={{
                  animation: `fadeInUp 0.8s ease-out ${i * 0.2}s both`,
                }}
              >
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-black">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-black mb-3">
                  {item.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="why-choose" className="py-20 md:py-28 bg-black text-white">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/2 right-0 w-96 h-96 bg-yellow-500 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="section-header text-4xl md:text-5xl font-bold mb-4 justify-center">
              Why Choose Nicholle Buffong
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              'Experienced Financial & Tax Professional',
              'Secure & Confidential Services',
              'Tax, Credit, and Business Expertise',
              'Fast, Reliable Support',
              'Year-Round Guidance',
              'Personalized Attention to Detail',
            ].map((item, i) => (
              <div
                key={i}
                className="flex gap-4 items-start"
                style={{
                  animation: `fadeInUp 0.8s ease-out ${i * 0.1}s both`,
                }}
              >
                <div className="w-6 h-6 bg-yellow-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <CheckCircle size={20} className="text-black" />
                </div>
                <p className="text-lg text-gray-100">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section id="testimonials" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="section-header text-4xl md:text-5xl font-bold text-black mb-4 justify-center">
              What Clients Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
{
 name: 'Client name 1',
 rating: 5,
 text: 'Sample review. A real client review goes here.',
 },
{
 name: 'Client name 2',
 rating: 5,
 text: 'Sample review. A real client review goes here.',
 },
{
 name: 'Client name 3',
 rating: 5,
 text: 'Sample review. A real client review goes here.',
 },
].map((testimonial, i) => (
              <div
                key={i}
                className="testimonial-card bg-gray-50 p-8 rounded-xl border border-gray-200"
                style={{
                  animation: `fadeInUp 0.8s ease-out ${i * 0.15}s both`,
                }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star
                      key={j}
                      size={20}
                      className="fill-yellow-500 text-yellow-500"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>
                <p className="font-semibold text-black">{testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="py-20 md:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="hidden md:block">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-br from-yellow-500 to-blue-300 rounded-2xl opacity-15" />
                <img
                  src="/images/e1714dc1.jpg"
                  alt="Nicholle Buffong"
                  className="relative rounded-2xl w-full h-auto object-cover shadow-xl"
                />
              </div>
            </div>
            <div className="animate-fade-up">
              <h2 className="section-header text-4xl md:text-5xl font-bold text-black mb-6 inline-block">
                About Nicholle
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                With years of experience in tax preparation, notary services,
                credit repair, and bookkeeping, Nicholle Buffong has built a
                reputation for excellence, integrity, and unwavering
                professionalism.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                Her commitment to understanding each client's unique financial
                situation drives her personalized approach to every engagement.
                Whether you're an individual managing personal finances or a
                business owner seeking expert bookkeeping support, Nicholle
                delivers reliable, confidential, and results-driven solutions.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed">
                Trust, accuracy, and professional excellence are the foundation
                of everything she does.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="py-16 md:py-24 bg-gradient-to-r from-yellow-500 to-yellow-600">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-black mb-6">
            Ready to Take Control of Your Finances?
          </h2>
          <p className="text-lg text-black text-opacity-80 mb-8 max-w-2xl mx-auto">
            Book a consultation with Nicholle today and start your journey
            toward financial confidence.
          </p>
          <button
            onClick={() =>
              (window.location.href = 'mailto:msbuffong@gmail.com')
            }
            className="bg-black text-white px-10 py-4 rounded-lg font-semibold text-lg hover:bg-gray-900 transition"
          >
            Book Your Consultation
          </button>
        </div>
      </section>
      <section id="contact" className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="section-header text-4xl md:text-5xl font-bold text-black mb-4 justify-center">
              Get In Touch
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Ready to work with a trusted financial professional? Contact us
              today.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto mb-12">
            <div className="space-y-8">
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Phone size={24} className="text-black" />
                </div>
                <div>
                  <h3 className="font-semibold text-black mb-1">Phone</h3>
                  <a
                    href="tel:4079906154"
                    className="text-gray-600 hover:text-yellow-600 transition text-lg"
                  >
                    407-990-6154
                  </a>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Mail size={24} className="text-black" />
                </div>
                <div>
                  <h3 className="font-semibold text-black mb-1">Email</h3>
                  <a
                    href="mailto:msbuffong@gmail.com"
                    className="text-gray-600 hover:text-yellow-600 transition text-lg"
                  >
                    msbuffong@gmail.com
                  </a>
                </div>
              </div>
            </div>
            <form ref={contactFormRef} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-yellow-500 focus:outline-none transition"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-yellow-500 focus:outline-none transition"
              />
              <input
                type="tel"
                placeholder="Your Phone"
                className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-yellow-500 focus:outline-none transition"
              />
              <textarea
                placeholder="Your Message"
                rows="4"
                className="w-full px-6 py-3 rounded-lg border-2 border-gray-200 focus:border-yellow-500 focus:outline-none transition resize-none"
              />
              <button
                type="button"
                onClick={() => {
                  const name =
                    document.querySelector('input[placeholder="Your Name"]')
                      ?.value || '';
                  const email =
                    document.querySelector('input[placeholder="Your Email"]')
                      ?.value || '';
                  const phone =
                    document.querySelector('input[placeholder="Your Phone"]')
                      ?.value || '';
                  const message =
                    document.querySelector(
                      'textarea[placeholder="Your Message"]',
                    )?.value || '';
                  const subject = `New Consultation Request from ${name}`;
                  const body = `Name: ${name}%0AEmail: ${email}%0APhone: ${phone}%0A%0AMessage:%0A${message.replace(/\n/g, '%0A')}`;
                  window.location.href = `mailto:msbuffong@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
                }}
                className="btn-gold w-full px-6 py-3 rounded-lg text-black font-semibold text-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
      <footer className="bg-black text-white py-12 border-t-2 border-yellow-600">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-2">Nicholle Buffong</h3>
              <p className="text-gray-400 text-sm">Tax & Financial Services</p>
              <p className="text-gray-500 text-sm mt-2">
                Professional financial support you can rely on.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2 text-sm">
                <a
                  href="#services"
                  className="text-gray-400 hover:text-yellow-500 transition"
                >
                  Services
                </a>
                <br />
                <a
                  href="#why-choose"
                  className="text-gray-400 hover:text-yellow-500 transition"
                >
                  About
                </a>
                <br />
                <a
                  href="#contact"
                  className="text-gray-400 hover:text-yellow-500 transition"
                >
                  Contact
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-400 text-sm">
                <a
                  href="tel:4079906154"
                  className="hover:text-yellow-500 transition"
                >
                  407-990-6154
                </a>
                <br />
                <a
                  href="mailto:msbuffong@gmail.com"
                  className="hover:text-yellow-500 transition"
                >
                  msbuffong@gmail.com
                </a>
              </p>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
            <p>
              © 2026 Nicholle Buffong – Tax & Financial Services. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
