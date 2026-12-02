import { useState, useEffect } from "react"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

const contents = [
  {
    title: "Latest Update!",
    description: "We've launched a Carbon Footprint Tool - measure your impact and discover ways to cut emissions",
    buttonText: "Explore",
    buttonLink: "#",
    image: "/images/carbon.jpg",
  },
  {
    title: "For Students",
    description: "START LEARNING SIGN UP FOR A FREE ACCOUNT NOW",
    buttonText: "JOIN NOW",
    buttonLink: "#join-now",
    image: "/images/game.jpeg",
  },
  {
    title: "For Teachers",
    description:
      "Learn. Teach. Inspire. Explore our courses for educators committed to environmental learning.",
    buttonText: "START YOUR COURSE",
    buttonLink: "#start-course",
    image: "/images/game.jpeg",
  },
  {
    title: "For New Course Launch",
    description: "New Course Alert! Learn the latest, act for the planet —",
    buttonText: "Enroll Now",
    buttonLink: "#enroll-now",
    image: "/images/game.jpeg",
  },
  {
    title: "For New Resource",
    description: "Explore Our Latest Resource",
    buttonText: "Explore",
    buttonLink: "#explore-resource",
    image: "/images/game.jpeg",
  },
]

export function ResourcesPopup() {
  const [currentToastIndex, setCurrentToastIndex] = useState(-1)
  const [isVisible, setIsVisible] = useState(false)

  // start the first toast after 20s
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentToastIndex(0)
      setIsVisible(true)
    }, 25000)
    return () => clearTimeout(timer)
  }, [])

  const handleClose = () => {
    setIsVisible(false)

    // wait for close animation (300ms), THEN wait 5s, then show next toast
    setTimeout(() => {
      const nextIndex = currentToastIndex + 1
      if (nextIndex < contents.length) {
        setTimeout(() => {
          setCurrentToastIndex(nextIndex)
          setIsVisible(true)
        }, 5000) // 5s gap
      } else {
        setCurrentToastIndex(-1) // all done
      }
    }, 300)
  }

  if (currentToastIndex === -1 || !isVisible) return null

  const currentContent = contents[currentToastIndex]

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-2 fade-in-0 duration-500 hidden lg:block">
      <Card className="relative w-[440px] shadow-2xl border-2 py-2 px-2">
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-2 right-2 z-10 h-6 w-6 bg-white/80 hover:bg-white cursor-pointer"
          onClick={handleClose}
        >
          <X className="h-3 w-3" />
        </Button>

        <CardContent className="p-0">
          <div className="flex">
            <div className="w-40 relative flex-shrink-0">
              <img
                src={currentContent.image}
                alt={currentContent.title}
                className="w-full h-full object-cover rounded-sm"
              />
            </div>

            <div className="flex-1 p-4 flex flex-col justify-center bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-950 dark:to-blue-950">
              <div className="space-y-2">
                <h3 className="text-xl not-last:font-bold text-foreground leading-tight">
                  {currentContent.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-3">
                  {currentContent.description}
                </p>

                <Button
                  size="lg2"
                  variant='org'
                  onClick={() => (window.location.href = currentContent.buttonLink)}
                  className="text-xl h-10 pb-[4px]"
                >
                  {currentContent.buttonText}
                </Button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
