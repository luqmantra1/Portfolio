import { FaCheck, FaArrowRight } from 'react-icons/fa'
import { SHOW_DISCOUNT, formatRM } from './servicesPricing.data'

function PricingCard({ tier, onSelect }) {
  const TierIcon = tier.icon
  const saving = tier.originalPrice - tier.discountedPrice
  const originalFormatted = formatRM(tier.originalPrice)
  const discountedFormatted = formatRM(tier.discountedPrice)
  const activeFormatted = SHOW_DISCOUNT ? discountedFormatted : originalFormatted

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
        {SHOW_DISCOUNT ? (
          <>
            <div className="price-discount-meta">
              <del className="price-original">
                <span className="sr-only">Original price: </span>
                {originalFormatted}
              </del>
              <span className="price-save-pill">
                Save {formatRM(saving)}
              </span>
            </div>
            <div className="price-main">
              <ins className="price-discounted">
                <span className="sr-only">Discounted price: </span>
                <span className="price-amount">{discountedFormatted}</span>
              </ins>
              <span className="price-currency">MYR</span>
            </div>
          </>
        ) : (
          <div className="price-main">
            <span className="price-amount">{originalFormatted}</span>
            <span className="price-currency">MYR</span>
          </div>
        )}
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
        <span>Request {tier.name} Quote ({activeFormatted})</span>
        <FaArrowRight className="cta-arrow" />
      </button>
    </div>
  )
}

export default PricingCard
