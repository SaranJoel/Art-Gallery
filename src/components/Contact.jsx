import { useState } from 'react'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    inquiryType: 'general',
    artworkId: '',
    message: ''
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate form submission
    console.log('Form submitted:', formData)
    setIsSubmitted(true)
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        inquiryType: 'general',
        artworkId: '',
        message: ''
      })
    }, 3000)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-medium text-white mb-6 tracking-wide">
              Contact Us
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed text-slate-200 font-light">
              Have questions about our artworks? Interested in purchasing? We'd love to hear from you.
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div>
            <h2 className="text-2xl font-medium text-slate-900 mb-8 tracking-wide">
              Send us a Message
            </h2>
            
            {isSubmitted ? (
              <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="text-green-600 text-2xl">✓</span>
                </div>
                <h3 className="text-lg font-medium text-green-900 mb-2">Message Sent!</h3>
                <p className="text-green-700">
                  Thank you for your inquiry. We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-slate-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-colors"
                      placeholder="Your full name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-colors"
                    placeholder="+1 (555) 123-4567"
                  />
                </div>
                
                <div>
                  <label htmlFor="inquiryType" className="block text-sm font-medium text-slate-700 mb-2">
                    Inquiry Type *
                  </label>
                  <select
                    id="inquiryType"
                    name="inquiryType"
                    required
                    value={formData.inquiryType}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-colors"
                  >
                    <option value="general">General Question</option>
                    <option value="purchase">Purchase Inquiry</option>
                    <option value="artist">Artist Submission</option>
                    <option value="exhibition">Exhibition Information</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="artworkId" className="block text-sm font-medium text-slate-700 mb-2">
                    Artwork ID (if applicable)
                  </label>
                  <input
                    type="text"
                    id="artworkId"
                    name="artworkId"
                    value={formData.artworkId}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-colors"
                    placeholder="e.g., #001, #002, etc."
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-slate-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-slate-900 focus:border-transparent transition-colors resize-none"
                    placeholder="Tell us more about your inquiry..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-slate-900 text-white px-8 py-4 text-sm font-light tracking-wide hover:bg-slate-800 transition-colors duration-200 rounded-lg"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
          
          {/* Contact Information */}
          <div>
            <h2 className="text-2xl font-medium text-slate-900 mb-8 tracking-wide">
              Get in Touch
            </h2>
            
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-medium text-slate-900 mb-4">Gallery Information</h3>
                <div className="space-y-3 text-slate-600">
                  <div className="flex items-start space-x-3">
                    <span className="text-slate-400 mt-1">📍</span>
                    <div>
                      <p className="font-medium">Gallery Address</p>
                      <p>123 Art District Boulevard</p>
                      <p>New York, NY 10001</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <span className="text-slate-400 mt-1">📞</span>
                    <div>
                      <p className="font-medium">Phone</p>
                      <p>+1 (555) 123-4567</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <span className="text-slate-400 mt-1">✉️</span>
                    <div>
                      <p className="font-medium">Email</p>
                      <p>info@digitalartgallery.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start space-x-3">
                    <span className="text-slate-400 mt-1">🕒</span>
                    <div>
                      <p className="font-medium">Hours</p>
                      <p>Tuesday - Saturday: 10:00 AM - 6:00 PM</p>
                      <p>Sunday: 12:00 PM - 5:00 PM</p>
                      <p>Monday: Closed</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-slate-900 mb-4">Quick Response</h3>
                <div className="bg-slate-100 rounded-lg p-6">
                  <p className="text-slate-600 leading-relaxed mb-4">
                    We typically respond to all inquiries within 24 hours. For urgent matters, 
                    please call us directly during business hours.
                  </p>
                  <div className="space-y-2 text-sm text-slate-500">
                    <p><strong>Purchase Inquiries:</strong> 1-2 hours</p>
                    <p><strong>General Questions:</strong> 24 hours</p>
                    <p><strong>Artist Submissions:</strong> 3-5 business days</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-slate-900 mb-4">Visit Our Gallery</h3>
                <div className="bg-slate-200 rounded-lg p-6 text-center">
                  <p className="text-slate-600 mb-4">
                    Experience our digital art collection in person. We offer private viewings 
                    and guided tours by appointment.
                  </p>
                  <button className="bg-slate-900 text-white px-6 py-3 text-sm font-light tracking-wide hover:bg-slate-800 transition-colors duration-200 rounded-lg">
                    Schedule a Visit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-medium text-slate-900 mb-4 tracking-wide">
              Frequently Asked Questions
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed">
              Find answers to common questions about our digital art collection and services.
            </p>
          </div>
          
          <div className="space-y-8">
            <div className="border-b border-slate-200 pb-6">
              <h3 className="text-lg font-medium text-slate-900 mb-3">
                How do I purchase a digital artwork?
              </h3>
              <p className="text-slate-600 leading-relaxed">
                You can purchase artworks directly through our website or contact us for a private consultation. 
                We accept various payment methods including cryptocurrency for select pieces.
              </p>
            </div>
            
            <div className="border-b border-slate-200 pb-6">
              <h3 className="text-lg font-medium text-slate-900 mb-3">
                Do you offer certificates of authenticity?
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Yes, all purchased artworks come with a digital certificate of authenticity and 
                blockchain verification when applicable.
              </p>
            </div>
            
            <div className="border-b border-slate-200 pb-6">
              <h3 className="text-lg font-medium text-slate-900 mb-3">
                Can I view artworks in person?
              </h3>
              <p className="text-slate-600 leading-relaxed">
                Absolutely! We offer private viewings and guided tours by appointment. 
                Contact us to schedule your visit.
              </p>
            </div>
            
            <div className="border-b border-slate-200 pb-6">
              <h3 className="text-lg font-medium text-slate-900 mb-3">
                Do you accept artist submissions?
              </h3>
              <p className="text-slate-600 leading-relaxed">
                We review artist submissions quarterly. Please use the contact form with 
                "Artist Submission" as your inquiry type and include your portfolio.
              </p>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-slate-900 mb-3">
                What is your return policy?
              </h3>
              <p className="text-slate-600 leading-relaxed">
                We offer a 7-day return policy for all purchases. Digital artworks are non-refundable 
                once downloaded, but we're happy to work with you on any concerns.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
