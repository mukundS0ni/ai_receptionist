import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Terminal } from "lucide-react"
import { Button } from "@/components/ui/button";
import ParticleComponent from "@/components/ParticleComponent";
import ParticleImage from "@/components/LogoParticleEffect";
import ParticleSliderComponent from "@/components/ParticleSlider";
import RotatingImages from "@/components/Homepage/RotatingImages";
import FeedbackMap from "@/components/Homepage/FeedbackMap";
import Testimonials from "@/components/Homepage/Testimonials";
import SpecialOffers from "@/components/Homepage/SpecialOffers";
import AboutHotel from "@/components/Homepage/AboutHotel";
import RoomAmenities from "@/components/Homepage/RoomAmenities";
import VisitPlaces from "@/components/Homepage/VisitPlaces";
import FacilitiesOffered from "@/components/Homepage/FacilitiesOffered";
import RoomsToBook from "@/components/Homepage/RoomsToBook";
import { useEffect, useState } from "react";
import LiveKitWidget from "@/components/ai-avatar/LiveKitWidget";


export default function Home() {

  const redirectToDocs = () => {
    window.open('https://ui.shadcn.com/docs', '_blank')
  }

  const [activeSection, setActiveSection] = useState("home");
  const [isVisible, setIsVisible] = useState(false);
  const [showSupport, setShowSupport] = useState(false);


  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="w-full px-5 pt-5 mb-1">
        {/* <ParticleComponent /> */}
        <RotatingImages />
      </div>
      <AboutHotel />
      <RoomsToBook/>
      <RoomAmenities/>
      <FacilitiesOffered/>
      <SpecialOffers />
      <VisitPlaces/>
      <Testimonials />
      <div className="flex flex-col items-center justify-center mb-2">
        <h1 className="text-xl">LOCATION</h1>
        <p className="text-5xl font-semibold">
          Where to Find Us
        </p>
      </div>
      <div className="hidden mb-4 sm:block">
      <div className='flex flex-row items-center justify-center gap-3 sm:w-full px-80'>
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
        <img src='/logo.jpg' className='w-10 h-10 rounded-full' />
        <hr className="h-1 mx-auto my-4 bg-gray-900 border-0 rounded sm:w-full md:my-10 dark:bg-gray-700"></hr>
      </div>
      </div>
      <FeedbackMap />
      {/* <div className="h-full w-max"><ParticleSliderComponent logoSrc="/op.png"/></div> */}


      {/* Floating AI Concierge Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button 
          size="lg"
          className="rounded-full shadow-elegant hover:shadow-glow transition-all duration-300 hover:scale-105 flex items-center gap-2 px-6 py-3"
          onClick={() => setShowSupport(true)}
        >
          <span className="font-medium">Talk to AI Concierge</span>
        </Button>
      </div>
            {/* LiveKit Widget */}
      {showSupport && (
        <div className="fixed inset-0 z-50 flex items-end justify-end p-6">
          <div className="pointer-events-auto">
            <LiveKitWidget setShowSupport={setShowSupport} />
          </div>
        </div>
      )}

    </>
  )
}
