import { useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone, Send } from 'lucide-react';

const initialForm = {
  name: '',
  email: '',
  phone: '',
  message: ''
};

function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedName, setSubmittedName] = useState('');

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = 'Please enter your full name (at least 2 characters).';
    }

    if (!formData.email.trim()) {
      nextErrors.email = 'Email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    const digitsOnly = formData.phone.replace(/\D/g, '');
    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone number is required.';
    } else if (digitsOnly.length < 7) {
      nextErrors.phone = 'Please enter a valid phone number (at least 7 digits).';
    }

    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message with at least 10 characters.';
    }

    return nextErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmittedName('');
      return;
    }

    setSubmittedName(formData.name.trim());
    setErrors({});
    setFormData(initialForm);
  };

  return (
    <>
      <section className="bg-white py-12 border-b border-paper-200 text-center">
        <div className="max-w-[1220px] mx-auto px-6">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-brand-700 mb-2">
            Get in Touch
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-paper-900 mb-3">
            Contact <span className="italic font-medium text-brand-700">Us</span>
          </h1>
          <p className="text-paper-600 max-w-xl mx-auto text-base sm:text-lg">
            Have a question about a residence or want to arrange a walkthrough? Reach out to our
            advisory team.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 reveal-section">
        <div className="max-w-[1220px] mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.25fr] gap-9 items-start">
            {/* Company Contact Info */}
            <aside className="bg-white border border-paper-200 rounded-2xl p-8 shadow-sm">
              <div className="relative rounded-xl overflow-hidden aspect-[16/9] mb-6">
                <img
                  src="/images/interior-living.jpg"
                  alt="Horizon Estates New York studio"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 40%, rgba(20,20,22,0.75) 100%)'
                  }}
                />
                <div className="absolute bottom-3 left-4 text-white">
                  <span className="block text-[11px] uppercase tracking-wider text-white/75">
                    Midtown Manhattan
                  </span>
                  <strong className="font-serif text-base font-medium">New York Studio</strong>
                </div>
              </div>
              <h2 className="font-display font-bold text-2xl text-brand-900 mb-2">Our Office</h2>
              <p className="text-paper-600 text-sm">
                Stop by our New York studio or reach out by phone or email—we reply within one
                business day.
              </p>

              <div className="flex flex-col gap-5 mt-6.5">
                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 border border-paper-200 text-brand-900 flex items-center justify-center shrink-0">
                    <MapPin size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <strong className="block text-brand-900 text-sm">Office Address</strong>
                    <span className="text-paper-600 text-sm">
                      450 Lexington Avenue, Suite 1800, New York, NY 10017
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 border border-paper-200 text-brand-900 flex items-center justify-center shrink-0">
                    <Phone size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <strong className="block text-brand-900 text-sm">Phone Number</strong>
                    <a
                      href="tel:+12125550190"
                      className="text-paper-600 text-sm hover:text-brand-900 transition-colors"
                    >
                      +1 (212) 555-0190
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 border border-paper-200 text-brand-900 flex items-center justify-center shrink-0">
                    <Mail size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <strong className="block text-brand-900 text-sm">Email Address</strong>
                    <a
                      href="mailto:hello@horizonestates.com"
                      className="text-paper-600 text-sm hover:text-brand-900 transition-colors"
                    >
                      hello@horizonestates.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-brand-50 border border-paper-200 text-brand-900 flex items-center justify-center shrink-0">
                    <Clock size={20} strokeWidth={1.8} />
                  </div>
                  <div>
                    <strong className="block text-brand-900 text-sm">Office Hours</strong>
                    <span className="text-paper-600 text-sm">
                      Monday &ndash; Saturday: 9:00 AM &ndash; 6:30 PM
                    </span>
                  </div>
                </div>
              </div>
            </aside>

            {/* Contact Form */}
            <div className="bg-white border border-paper-200 rounded-2xl p-8 shadow-sm">
              <h2 className="font-display font-bold text-2xl text-brand-900 mb-2">
                Send Us a Note
              </h2>
              <p className="text-paper-600 text-sm mb-6">
                Share what kind of home or neighborhood you&apos;re looking for and an advisor
                will follow up.
              </p>

              {submittedName && (
                <div
                  className="flex items-start gap-3 p-4 rounded-xl bg-teal-50 text-teal-800 text-sm mb-5 photo-fade-in"
                  role="status"
                >
                  <CheckCircle2 size={20} className="shrink-0 mt-0.5" />
                  <div>
                    <strong>Thank you, {submittedName}!</strong>
                    <p className="mt-1">
                      Your message has been received. A Horizon Estates advisor will reach
                      out to you shortly.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4.5">
                  <div className="md:col-span-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-paper-500 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-paper-300 bg-white text-sm focus:outline-none focus:border-brand-800"
                      placeholder="Enter your full name"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                    />
                    {errors.name && (
                      <span className="block text-xs text-red-700 mt-1">{errors.name}</span>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold uppercase tracking-wider text-paper-500 mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-paper-300 bg-white text-sm focus:outline-none focus:border-brand-800"
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                    />
                    {errors.email && (
                      <span className="block text-xs text-red-700 mt-1">{errors.email}</span>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-paper-500 mb-1.5"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-paper-300 bg-white text-sm focus:outline-none focus:border-brand-800"
                      placeholder="+1 (555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                    />
                    {errors.phone && (
                      <span className="block text-xs text-red-700 mt-1">{errors.phone}</span>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold uppercase tracking-wider text-paper-500 mb-1.5"
                    >
                      Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-paper-300 bg-white text-sm focus:outline-none focus:border-brand-800"
                      placeholder="Tell us about the home or neighborhood you have in mind..."
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                    />
                    {errors.message && (
                      <span className="block text-xs text-red-700 mt-1">{errors.message}</span>
                    )}
                  </div>

                  <div className="md:col-span-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-brand-900 text-white text-sm font-semibold hover:bg-brand-800 cursor-pointer transition-all"
                    >
                      <Send size={16} />
                      Send Message
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
