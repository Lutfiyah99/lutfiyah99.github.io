import Contact from "./components/Contact";
import Features from "./components/Features";
import Hero from "./components/Hero";
import NavBar from "./components/NavBar";
import Portofolio from "./components/Portofolio";
import Resume from "./components/Resume";
import Testimonial from "./components/Testimonial";
import Footer from "./components/Footer";

export default function App() {
    return (
        <div className="bg-gray-100 dark:bg-black min-h-screen transition-all duration-300">
            <NavBar/>
            <main className="max-w-7xl mx-auto px-4 md:px-10 lg:px-14 xl:px-12">
                <Hero/>
                <Features/>
                <Portofolio/>
                <Resume/>
                <Testimonial/>
                <Contact/>
                <Footer/>
            </main>
        </div>
    )
}