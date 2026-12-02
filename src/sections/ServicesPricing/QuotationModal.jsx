import { FaCheck, FaEnvelope, FaWhatsapp, FaCopy, FaTimes } from 'react-icons/fa'
import CountryCodeSelect from '../../components/ui/CountryCodeSelect'
import './QuotationModal.css'

function QuotationModal({
  selectedPlan,
  inquirySent,
  copied,
  formData,
  setFormData,
  onClose,
  onSubmit,
  onWhatsApp,
  onCopy
}) {
  return (
    <div className="inquiry-modal-backdrop" onClick={onClose}>
      <div className="inquiry-modal-card glass-panel" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <div className="modal-tier-badge-row">
              <span className="modal-plan-pill">{selectedPlan.name} Package</span>
              <span className="modal-price-pill">{selectedPlan.priceMYR} MYR</span>
            </div>
            <h3 className="modal-title">Request Quotation & Proposal</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <FaTimes />
          </button>
        </div>

        <p className="modal-intro">
          This request will be sent directly to <strong>luqmantra1@gmail.com</strong>. Fill in your project
          details below to receive an official proposal.
        </p>

        {inquirySent ? (
          <div className="modal-success-box">
            <FaCheck className="success-icon" />
            <h4>Email Client Activated!</h4>
            <p>
              Your quotation draft has been dispatched to <strong>luqmantra1@gmail.com</strong>.
              You can also message me on WhatsApp for immediate response.
            </p>
            <div className="modal-post-actions">
              <button className="btn btn-primary" onClick={onWhatsApp}>
                <FaWhatsapp /> Chat on WhatsApp
              </button>
              <button className="btn btn-secondary" onClick={onClose}>
                Close
              </button>
            </div>
          </div>
        ) : (
          <form className="modal-form" onSubmit={onSubmit}>
            <div className="form-group">
              <label htmlFor="inquiry-name">Your Name / Organization *</label>
              <input
                id="inquiry-name"
                type="text"
                required
                placeholder="e.g. Ahmad Razif, Horizon Ventures"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="form-row-modal">
              <div className="form-group">
                <label htmlFor="inquiry-email">Work Email *</label>
                <input
                  id="inquiry-email"
                  type="email"
                  required
                  placeholder="e.g. ahmad@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="inquiry-phone">Phone / WhatsApp (Optional)</label>
                <CountryCodeSelect
                  selectedDialCode={formData.countryCode}
                  onSelectCountry={(dialCode) => setFormData((prev) => ({ ...prev, countryCode: dialCode }))}
                  phoneNumber={formData.phone}
                  onPhoneNumberChange={(phone) => setFormData((prev) => ({ ...prev, phone }))}
                  inputId="inquiry-phone"
                  inputPlaceholder={formData.countryCode === '+60' ? 'e.g. 12-345 6789' : 'e.g. 123 456 7890'}
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="inquiry-message">Project Scope & Expected Requirements *</label>
              <textarea
                id="inquiry-message"
                rows="4"
                required
                placeholder="Briefly describe what you'd like to build, timeline, or server environment details..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              ></textarea>
            </div>

            {/* Direct Send Buttons */}
            <div className="modal-actions-bar">
              <button type="submit" className="btn btn-primary send-email-btn">
                <FaEnvelope />
                <span>Send to luqmantra1@gmail.com</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary whatsapp-btn"
                onClick={onWhatsApp}
                title="Send via WhatsApp"
              >
                <FaWhatsapp />
                <span>WhatsApp</span>
              </button>

              <button
                type="button"
                className="btn btn-secondary copy-btn"
                onClick={onCopy}
                title="Copy details to clipboard"
              >
                <FaCopy />
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default QuotationModal
