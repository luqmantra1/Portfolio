import { useState } from 'react'
import { FaShieldAlt, FaBolt, FaEnvelope } from 'react-icons/fa'
import { tiers, SHOW_DISCOUNT, OFFER_END_DATE, formatRM } from './servicesPricing.data'
import PricingCard from './PricingCard'
import QuotationModal from './QuotationModal'
import './ServicesPricing.css'

function ServicesPricing() {
  const [selectedPlan, setSelectedPlan] = useState(null)
  const [inquirySent, setInquirySent] = useState(false)
  const [copied, setCopied] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+60',
    phone: '',
    message: ''
  })

  const largestSaving = Math.max(...tiers.map((tier) => tier.originalPrice - tier.discountedPrice))
  const offerEndText = OFFER_END_DATE.trim()

  const handleOpenInquiry = (tier) => {
    const activePrice = SHOW_DISCOUNT ? tier.discountedPrice : tier.originalPrice
    setSelectedPlan({ ...tier, priceMYR: formatRM(activePrice) })
    setInquirySent(false)
    setCopied(false)
  }

  const handleCloseModal = () => {
    setSelectedPlan(null)
  }

  const getFormattedPhone = () => {
    if (!formData.phone || !formData.phone.trim()) return 'N/A'
    const trimmed = formData.phone.trim()
    if (trimmed.startsWith('+')) return trimmed
    return `${formData.countryCode} ${trimmed}`
  }

  const generateEmailContent = () => {
    const subject = `[Quotation Request] ${selectedPlan.name} Package (${selectedPlan.priceMYR}) - ${formData.name || 'New Client'}`
    const body =
      `Hi Luqman,

I would like to request an official quotation for the following package:

=====================================
Package: ${selectedPlan.name} (${selectedPlan.tagline})
Estimated Investment: ${selectedPlan.priceMYR} (${selectedPlan.priceSubtext})
Estimated Timeline: ${selectedPlan.timeline}
=====================================

Client Details:
Name / Company: ${formData.name || 'N/A'}
Email: ${formData.email || 'N/A'}
Phone / WhatsApp: ${getFormattedPhone()}

Project Requirements & Scope:
${formData.message || 'Please provide quotation details and availability.'}

Best regards,
${formData.name || 'Prospective Client'}`

    return { subject, body }
  }

  const handleSubmitInquiry = (e) => {
    e.preventDefault()
    const { subject, body } = generateEmailContent()
    window.location.href = `mailto:luqmantra1@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setInquirySent(true)
  }

  const handleWhatsAppInquiry = () => {
    const formattedPhone = getFormattedPhone()
    const contactInfo = formattedPhone !== 'N/A' ? ` My contact number is ${formattedPhone}.` : ''
    const text = `Hi Luqman! I'm interested in your *${selectedPlan.name} Package (${selectedPlan.priceMYR})* for freelance web & IT services. My name is ${formData.name || 'a prospective client'}.${contactInfo} Could we discuss details?`
    window.open(`https://wa.me/60175337009?text=${encodeURIComponent(text)}`, '_blank')
  }

  const handleCopyDetails = () => {
    const { subject, body } = generateEmailContent()
    navigator.clipboard.writeText(`To: luqmantra1@gmail.com\nSubject: ${subject}\n\n${body}`)
    setCopied(true)
    setTimeout(() => setCopied(false), 3000)
  }

  return (
    <section id="pricing" className="portfolio-pricing">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="section-pill">
            <FaBolt />
            <span>Freelance & Consulting</span>
          </div>
          <h2 className="section-title">
            Services & <span className="text-gradient">Pricing Quotations</span>
          </h2>
          <p className="section-subtitle">
            Transparent, enterprise-grade engineering tiers with rates in <strong>Malaysian Ringgit (MYR)</strong>.
            Direct quotation inquiries routed immediately to <strong>luqmantra1@gmail.com</strong>.
          </p>
        </div>

        {/* Launch Offer Banner */}
        {SHOW_DISCOUNT && (
          <div className="launch-offer-row">
            <span className="launch-offer-pill">
              Launch offer: save up to {formatRM(largestSaving)}
              {offerEndText ? ` until ${offerEndText}` : ''}
            </span>
          </div>
        )}

        {/* 3-Tier Pricing Grid */}
        <div className="pricing-grid">
          {tiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} onSelect={handleOpenInquiry} />
          ))}
        </div>

        {/* Custom Scope / Consultation Banner */}
        <div className="custom-scope-banner glass-panel">
          <div className="banner-left">
            <div className="banner-icon-box">
              <FaShieldAlt />
            </div>
            <div className="banner-text">
              <h4 className="banner-title">Need a Tailored Scope, Server Hardening, or Custom Retainer?</h4>
              <p className="banner-desc">
                Whether you need dedicated Linux server setup, Checkmk automated alerting, custom API development,
                or monthly IT maintenance, I provide customized quotations tailored to your exact infrastructure requirements.
              </p>
            </div>
          </div>
          <div className="banner-right">
            <a
              href="mailto:luqmantra1@gmail.com?subject=Custom%20Scope%20Quotation%20Inquiry%20-%20Luqman%20Hakim"
              className="btn btn-outline-glow banner-btn"
            >
              <FaEnvelope /> Email Custom Quotation
            </a>
          </div>
        </div>
      </div>

      {/* Interactive Quotation Modal */}
      {selectedPlan && (
        <QuotationModal
          selectedPlan={selectedPlan}
          inquirySent={inquirySent}
          copied={copied}
          formData={formData}
          setFormData={setFormData}
          onClose={handleCloseModal}
          onSubmit={handleSubmitInquiry}
          onWhatsApp={handleWhatsAppInquiry}
          onCopy={handleCopyDetails}
        />
      )}
    </section>
  )
}

export default ServicesPricing
