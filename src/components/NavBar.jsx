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
                    <img src="./public/profile.png" alt="Photo Profile" className="object-cover w-14 h-14 lg:w-20 lg:h-20 rounded-full" />
                </div>

                <button type="button" onClick={() => setBukaToggle(!bukaToggle)} className="lg:hidden p-2 text-gray-600 dark:text-gray-400 cursor-pointer">{!bukaToggle? <span>☰</span> : <span>✕</span> }</button>

                <div className={`${bukaToggle? 'block': 'hidden'} absolute top-full left-0 w-full bg-gray-100 dark:bg-black shadow-md dark:shadow-amber-50 lg:static lg:block lg:w-auto lg:bg-transparent lg:shadow-none`}>
                    <nav>
                        <ul className="flex flex-col items-center lg:flex-row text-base lg:text-xl text-gray-600 dark:text-gray-400">
                            <li className="py-3 px-6 lg:p-0 lg:mr-10">
                                <a href="#home" onClick={() => setBukaToggle(false)} className="hover:text-pink-400">Home</a>
                            </li>
                            <li className="py-3 px-6 lg:p-0 lg:mr-10">
                                <a href="#features" onClick={() => setBukaToggle(false)} className="hover:text-pink-400">Features</a>
                            </li>
                            <li className="py-3 px-6 lg:p-0 lg:mr-10">
                                <a href="#portofolio" onClick={() => setBukaToggle(false)} className="hover:text-pink-400">Portofolio</a>
                            </li>
                            <li className="py-3 px-6 lg:p-0 lg:mr-10">
                                <a href="#resume" onClick={() => setBukaToggle(false)} className="hover:text-pink-400">Resume</a>
                            </li>
                            <li className="py-3 px-6 lg:p-0 lg:mr-10">
                                <a href="#testimonial" onClick={() => setBukaToggle(false)} className="hover:text-pink-400">Testimonial</a>
                            </li>
                            <li className="py-3 px-6 lg:p-0 lg:mr-10">
                                <a href="#contact" onClick={() => setBukaToggle(false)} className="hover:text-pink-400">Contacts</a>
                            </li>
                            <li>
                                <button onClick={toggleTema}>
                                    {tema === 'light' ? <ToggleDark/> : <ToggleLight/> }
                                </button>
                            </li>
                        </ul>
                    </nav>
                </div>
            </div>
        </header>
    )
}

function ToggleLight() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round"
            strokeLinejoin="round" className="w-[20px] h-[20px] md:w-[35px] md:h-[35px] mb-3 md:mb-0 cursor-pointer lucide lucide-moon preview-icon">
            <path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401" />
        </svg>
    )
}

function ToggleDark() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
            fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="w-[20px] h-[20px] md:w-[35px] md:h-[35px] mb-3 md:mb-0 cursor-pointer lucide lucide-sun preview-icon">
                                    <circle cx="12" cy="12" r="4" />
                                    <path d="M12 2v2" />
                                    <path d="M12 20v2" />
                                    <path d="m4.93 4.93 1.41 1.41" />
                                    <path d="m17.66 17.66 1.41 1.41" />
                                    <path d="M2 12h2" />
                                    <path d="M20 12h2" />
                                    <path d="m6.34 17.66-1.41 1.41" />
                                    <path d="m19.07 4.93-1.41 1.41" />
                                </svg>
    )
}