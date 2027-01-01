import Contact from "./components/Contact";
import Features from "./components/Features";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import Portofolio from "./components/Portofolio";
import Resume from "./components/Resume";
import Testimonial from "./components/Testimonial";
import Footer from "./components/Footer";
import Lenis from "lenis";
import { useEffect } from "react";

export default function App() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            smoothWheel: true,
        });

        let rafId;
        function raf(time) {
            lenis.raf(time);
            rafId = requestAnimationFrame(raf);
        }

        rafId = requestAnimationFrame(raf);
        return () => {
            cancelAnimationFrame(rafId);
            lenis.destroy();
        };
    }, []);

    return (
        <div className="bg-gray-100 dark:bg-black min-h-screen transition-all duration-300">
            <NavBar/>
            <main className="max-w-7xl mx-auto px-2.5 md:px-10 lg:px-14 xl:px-12">
                <Hero/>
                <Features/>
                <Portofolio/>
                <Resume/>
                <h2 className="md:hidden text-base dark:text-white font-bold text-left">Testimonial & Contact</h2>
                <div className="flex md:block items-stretch gap-2 md:gap-0">
                    <div className="w-[55%] h-full md:w-full min-w-0">
                        <Testimonial />
                    </div>
                    <div className="w-[45%] md:w-full min-w-0">
                        <Contact />
                    </div>
                </div>
                <Footer/>
            </main>
        </div>
    )
}