import Header from "./Componants/Header";
import About from "./Sections/About";
import Features from "./Sections/Features";
import HeroSection from "./Sections/HeroSection";

export default function App() {
  return (
    <div className="w-full bg-[#1B2330] flex justify-center">
      <main className="w-[85%] h-full flex flex-col items-center gap-5">
        <Header />
        <HeroSection />
        <Features />
        <About />
      </main>
    </div>
  );
}
