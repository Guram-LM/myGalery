import { useEffect, useState } from "react"
import { images } from "./BgImages"

const BgSlider = () => {
    const [current, setCurrent] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent(prev => (prev + 1) % images.length)
        }, 3000)

        return () => clearInterval(interval)
    }, [])

  return (
     <div className="absolute inset-0">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
            index === current ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
      <div className="absolute inset-0 bg-black/50"></div>
    </div>
  )
}

export default BgSlider