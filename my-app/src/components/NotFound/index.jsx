import Header from '../Header'
import './index.css'
const NotFound = () => {
  return (
    <div>
      <Header />
      <img
        src="https://static.vecteezy.com/system/resources/thumbnails/026/573/373/original/rain-umbrella-404-error-animation-protection-weather-rainy-error-message-gif-motion-graphic-autumn-umbrella-raindrops-falling-animated-cartoon-line-object-4k-isolated-on-white-background-video.jpg"
        alt="not found"
        className="not-found-img"
      />
      <h1>Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
    </div>
  )
}

export default NotFound;