import { LucideMoon, LucideSun } from "lucide-react";
import { useState, useEffect } from "react";

export default function NavBar() {
    const [bukaToggle, setBukaToggle] = useState(false);
    const [tema, setTema] = useState('light');

    useEffect(()=> {
        document. documentElement.setAttribute('data-theme', tema);
    }, [tema]);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) setBukaToggle(false);
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleTema = () => {
        setTema((prev) => (prev === 'dark' ? 'light' : 'dark'));
    }

    return (
        <header className="fixed top-0 left-0 w-full z-50">
            <div className="flex justify-between items-center py-2 px-4 md:px-6 lg:py-2 lg:px-10 bg-gray-100 dark:bg-black dark:border-b dark:border-white/15 dark:shadow-[0_8px_20px_-4px_rgba(255,255,255,0.08)] shadow-md">
                <div>
                    <img src="/profile.png" alt="Photo Profile" className="object-cover w-11 h-11 lg:w-16 lg:h-16 rounded-full" />
                </div>

                <button type="button" onClick={() => setBukaToggle(!bukaToggle)} className="lg:hidden p-2 text-2xl text-gray-600 dark:text-gray-400 cursor-pointer">{!bukaToggle? <span>☰</span> : <span>✕</span> }</button>

                <div className={`${bukaToggle? 'block': 'hidden'} absolute top-full left-0 w-full bg-gray-100 dark:bg-black shadow-md dark:shadow-amber-50 lg:static lg:block lg:w-auto lg:bg-transparent lg:shadow-none`}>
                    <nav>
                        <ul className="flex flex-col items-center lg:flex-row text-sm lg:text-lg text-gray-600 dark:text-gray-400">
                            <li className="py-2 md:py-3 md:px-6 lg:p-0 lg:mr-10">
                                <a href="#home" onClick={() => setBukaToggle(false)} className="hover:text-pink-400">Home</a>
                            </li>
                            <li className="py-2 md:py-3 md:px-6 lg:p-0 lg:mr-10">
                                <a href="#features" onClick={() => setBukaToggle(false)} className="hover:text-pink-400">Features</a>
                            </li>
                            <li className="py-2 md:py-3 md:px-6 lg:p-0 lg:mr-10">
                                <a href="#portofolio" onClick={() => setBukaToggle(false)} className="hover:text-pink-400">Portofolio</a>
                            </li>
                            <li className="py-2 md:py-3 md:px-6 lg:p-0 lg:mr-10">
                                <a href="#resume" onClick={() => setBukaToggle(false)} className="hover:text-pink-400">Resume</a>
                            </li>
                            <li className="py-2 md:py-3 md:px-6 lg:p-0 lg:mr-10">
                                <a href="#testimonial" onClick={() => setBukaToggle(false)} className="hover:text-pink-400">Testimonial</a>
                            </li>
                            <li className="py-2 md:py-3 md:px-6 lg:p-0 lg:mr-10">
                                <a href="#contact" onClick={() => setBukaToggle(false)} className="hover:text-pink-400">Contacts</a>
                            </li>
                            <li>
                                <button onClick={toggleTema}>
                                    {tema === 'light' ? <LucideSun className="w-[20px] h-[20px] md:w-[30px] md:h-[30px] mb-3 md:mb-0 cursor-pointer lucide lucide-sun preview-icon" /> 
                                    : <LucideMoon className="w-[20px] h-[20px] md:w-[30px] md:h-[30px] mb-3 md:mb-0 cursor-pointer lucide lucide-moon preview-icon" /> }
                                </button>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    )
}