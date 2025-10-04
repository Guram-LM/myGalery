import AboutContent from "./AboutContent"
import BgSlider from "./BgSlider"


const About = () => {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <BgSlider />
      <AboutContent />
    </div>
  )
}

export default About