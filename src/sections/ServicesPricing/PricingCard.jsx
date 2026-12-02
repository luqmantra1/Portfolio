import { FaCheck, FaArrowRight } from 'react-icons/fa'

function PricingCard({ tier, onSelect }) {
  const TierIcon = tier.icon

  return (
    <div className={`pricing-card glass-panel ${tier.highlighted ? 'tier-highlighted' : ''}`}>
      {/* Highlight Badge */}
      <div className="card-top-badge-container">
        <span className={`plan-badge ${tier.highlighted ? 'badge-featured' : 'badge-regular'}`}>
          {tier.badge}
        </span>
      </div>

      {/* Card Header */}
      <div className="tier-header">
        <div className="tier-icon-wrap">
          <TierIcon className="tier-icon" />
        </div>
        <div className="tier-titles">
          <h3 className="tier-name">{tier.name}</h3>
          <span className="tier-tagline">{tier.tagline}</span>
        </div>
      </div>

      {/* Price in MYR Box */}
      <div className="tier-price-box">
        <div className="price-main">
          <span className="price-amount">{tier.priceMYR}</span>
          <span className="price-currency">MYR</span>
        </div>
        <span className="price-subtext">{tier.priceSubtext}</span>
      </div>

      {/* Delivery Timeline Pill */}
      <div className="timeline-pill">
        <span className="timeline-dot"></span>
        <span>{tier.timeline}</span>
      </div>

      {/* Description */}
      <p className="tier-desc">{tier.description}</p>

      {/* Features List */}
      <div className="features-container">
        <span className="features-headline">Included Specifications:</span>
        <ul className="features-list">
          {tier.features.map((feature, fIdx) => (
            <li key={fIdx} className="feature-item">
              <div className="feature-check-circle">
                <FaCheck className="check-icon" />
              </div>
              <span className="feature-text">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Deliverable Callout */}
      <div className="deliverable-note">
        <strong>Deliverable:</strong> {tier.deliverables}
      </div>

      {/* CTA Button */}
      <button
        className={`btn tier-cta-btn ${tier.highlighted ? 'btn-primary' : 'btn-secondary'}`}
        onClick={() => onSelect(tier)}
      >
        <span>Request {tier.name} Quote ({tier.priceMYR})</span>
        <FaArrowRight className="cta-arrow" />
      </button>
    </div>
  )
}

export default PricingCard
