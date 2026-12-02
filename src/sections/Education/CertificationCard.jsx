import { FaExternalLinkAlt, FaShieldAlt } from 'react-icons/fa'

function CertificationCard({ cert }) {
  return (
    <div className="cert-card glass-panel">
      <div className="cert-top-row">
        <span className="cert-category-badge">{cert.badgeCategory}</span>
        <span className="cert-issuer-badge">{cert.issuer}</span>
      </div>

      {cert.image && (
        <div className="cert-image-frame">
          <img
            src={cert.image}
            alt={`${cert.name} certification`}
            className="cert-badge-img"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
        </div>
      )}

      <div className="cert-body">
        <h4 className="cert-name">{cert.name}</h4>
        <p className="cert-desc">{cert.description}</p>
      </div>

      {cert.verifyUrl ? (
        <a
          href={cert.verifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="cert-verify-btn"
        >
          <span>Verify Credential</span>
          <FaExternalLinkAlt className="verify-icon" />
        </a>
      ) : (
        <div className="cert-verified-static">
          <FaShieldAlt className="shield-check" /> Verified Industry Credential
        </div>
      )}
    </div>
  )
}

export default CertificationCard
