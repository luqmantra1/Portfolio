import { FaSearch, FaTimes, FaCheck } from 'react-icons/fa'

function CountryDropdown({
  searchInputRef,
  listRef,
  searchQuery,
  onSearchChange,
  onClearSearch,
  onKeyDown,
  popularList,
  regularList,
  filteredCountries,
  selectedDialCode,
  focusedIndex,
  onSelect
}) {
  const renderCountryButton = (country, keyPrefix, isFocused = false) => {
    const isSelected = country.dial_code === selectedDialCode
    return (
      <button
        key={`${keyPrefix}-${country.code}-${country.dial_code}`}
        type="button"
        className={`country-item ${isSelected ? 'selected' : ''} ${isFocused ? 'focused' : ''}`}
        onClick={() => onSelect(country)}
        role="option"
        aria-selected={isSelected}
      >
        <div className="country-item-left">
          <span className="country-item-flag">{country.flag}</span>
          <span className="country-item-name">{country.name}</span>
          <span className="country-item-iso">({country.code})</span>
        </div>
        <div className="country-item-right">
          <span className="country-item-dial">{country.dial_code}</span>
          {isSelected && <FaCheck className="country-item-check" />}
        </div>
      </button>
    )
  }

  return (
    <div className="country-dropdown-popover glass-panel" role="listbox">
      {/* Search Header */}
      <div className="country-search-bar">
        <FaSearch className="country-search-icon" />
        <input
          ref={searchInputRef}
          type="text"
          className="country-search-input"
          placeholder="Search country or code (e.g. Malaysia, +60, 65, US)..."
          value={searchQuery}
          onChange={onSearchChange}
          onKeyDown={onKeyDown}
        />
        {searchQuery && (
          <button
            type="button"
            className="country-search-clear"
            onClick={onClearSearch}
            aria-label="Clear search"
          >
            <FaTimes />
          </button>
        )}
      </div>

      {/* Results List */}
      <div className="country-list-scroll" ref={listRef}>
        {searchQuery.trim() === '' ? (
          <>
            {/* Popular / Quick Select Section */}
            <div className="country-section-header">Popular / Frequent</div>
            {popularList.map((country) => renderCountryButton(country, 'pop'))}

            <div className="country-section-header">All Countries ({regularList.length})</div>
            {regularList.map((country, idx) =>
              renderCountryButton(country, 'all', focusedIndex === idx)
            )}
          </>
        ) : filteredCountries.length === 0 ? (
          <div className="country-no-results">
            <p>No countries found matching &ldquo;{searchQuery}&rdquo;</p>
            <span>Try searching by country name, country code, or dial prefix.</span>
          </div>
        ) : (
          filteredCountries.map((country, idx) =>
            renderCountryButton(country, 'search', focusedIndex === idx)
          )
        )}
      </div>

      {/* Quick Footer hint */}
      <div className="country-dropdown-footer">
        <span>240+ countries & territories available</span>
      </div>
    </div>
  )
}

export default CountryDropdown
