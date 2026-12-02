import { useState, useEffect } from 'react'
import LoadingScreen from './components/ui/LoadingScreen'
import Portfolio from './components/layout/Portfolio'
import ResumeApp from './resume/App'

function App() {
  const [isLoading, setIsLoading] = useState(true)
  const [currentView, setCurrentView] = useState('portfolio') // 'portfolio' or 'resume'

  const handleLoadingComplete = () => {
    setIsLoading(false)
  }

  const navigateToResume = () => {
    setCurrentView('resume')
    window.scrollTo({
      top: 0,
      behavior: 'auto'
    })
  }

  const navigateToPortfolio = () => {
    setCurrentView('portfolio')
    window.scrollTo({
      top: 0,
      behavior: 'auto'
    })
  }

  if (isLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />
  }

  return (
    <div className="App">
      {currentView === 'portfolio' ? (
        <Portfolio onNavigateToResume={navigateToResume} />
      ) : (
        <ResumeApp onNavigateToPortfolio={navigateToPortfolio} />
      )}
    </div>
  )
}

export default App
