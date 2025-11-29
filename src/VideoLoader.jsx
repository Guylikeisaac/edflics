import { useState, useEffect } from 'react'
import './VideoLoader.css'

function VideoLoader({ onComplete }) {
  const [isLoading, setIsLoading] = useState(true)

  const handleVideoEnd = () => {
    setTimeout(() => {
      setIsLoading(false)
      onComplete()
    }, 500)
  }

  const handleSkip = () => {
    setIsLoading(false)
    onComplete()
  }

  useEffect(() => {
    // Auto skip after 30 seconds if video doesn't end
    const timer = setTimeout(() => {
      if (isLoading) {
        setIsLoading(false)
        onComplete()
      }
    }, 30000)
    return () => clearTimeout(timer)
  }, [isLoading, onComplete])

  if (!isLoading) {
    return null
  }

  return (
    <div className="video-loader-container">
      <div className="video-wrapper">
        <video
          autoPlay
          muted
          playsInline
          onEnded={handleVideoEnd}
          className="loader-video"
          crossOrigin="anonymous"
        >
          <source src="/1764402436778~3.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <button className="skip-button" onClick={handleSkip}>
          Skip ➜
        </button>
      </div>
    </div>
  )
}

export default VideoLoader
