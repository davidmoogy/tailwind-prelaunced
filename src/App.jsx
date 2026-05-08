import FeaturesSection from "./components/FeaturesSection"
import Header from "./components/Header"
import HeroSection from "./components/HeroSection"
import ShowcaseSection from "./components/ShowcaseSection"

function App() {
  return (
    <div className="min-h-screen bg-[#f6f6f6] px-4 md:px-8 lg:px-12 pt-6">
      <div className="mx-auto max-w-[1300px]">
        <Header />
        <HeroSection />
        <ShowcaseSection />
        <FeaturesSection />
      </div>
    </div>
  )
}

export default App