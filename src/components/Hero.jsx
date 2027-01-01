import { useState, useEffect } from "react";
import html5Img from "../assets/HTML5.png";
import jsImg from "../assets/JavaScript.png";
import tailwindImg from "../assets/Tailwind CSS.png";
import reactImg from "../assets/React.png";
import nodeImg from "../assets/Node.js.png";
import linux from "../assets/Linux.png";
import postgresql from "../assets/PostgresSQL.png";

const kata = [
    'Web Developer',
    'Sys Administrator',
];

const techIcons = [
    { name: "HTML5 & CSS", src: html5Img },
    { name: "JavaScript", src: jsImg },
    { name: "Tailwind CSS", src: tailwindImg },
    { name: "React", src: reactImg },
    { name: "Node.js", src: nodeImg },
    { name: "Linux", src: linux },
    { name: "PostgresSQL", src: postgresql },
];

export default function Hero() {
    const [indexKata, setIndexKata] = useState(0);
    const [indexHuruf, setIndexHuruf] = useState(0);
    const [itemTerhapus, setItemTerhapus] = useState(false);
    const [activeBtn, setActiveBtn] = useState("connect");

    useEffect(() => {
        const kataSekarang = kata[indexKata];

        let kecepatan = itemTerhapus ? 70 : 120;

        if (!itemTerhapus && indexHuruf === kataSekarang.length) {
            kecepatan = 2000;
        } else if (itemTerhapus && indexHuruf === 0) {
            kecepatan = 500;
        };

        const timer = setTimeout(() => {
            if (!itemTerhapus && indexHuruf === kataSekarang.length) {
                setItemTerhapus(true);
            } else if (itemTerhapus && indexHuruf === 0) {
                setItemTerhapus(false);
                setIndexKata((prev) => (prev + 1) % kata.length);
            } else {
                setIndexHuruf((prev) => prev + (itemTerhapus ? -1 : 1));
            }
        }, kecepatan);

        return () => clearTimeout(timer);
    }, [indexHuruf, itemTerhapus, indexKata]);

    return (
        <section id="home" className="scroll-mt-28">
            {/* container title dan photo */}
            <div className="flex px-1 md:px-3 gap-1 md:gap-10 pt-20 items-center lg:flex-row lg:pt-30 lg:justify-between lg:gap-8">

                {/* CONTAINER TITLE */}
                <div className="w-[80%] lg:w-[55%] md:mt-4">
                    <span className="text-xs md:text-lg font-medium tracking-wider text-gray-600 dark:text-gray-400">Welcome To My World</span>

                    {/* conatiner name & role */}
                    <div>
                        <h1 className="text-xl mt-1 md:text-4xl lg:text-6xl font-semibold lg:mt-5 md:mb-3 dark:text-white">Hi, I'm
                            <span className="text-pink-400 font-bold"> Lutfiyah Ramadhani</span>
                        </h1>
                        <h2 className="text-base md:text-3xl lg:text-4xl xl:text-5xl font-bold min-h-[2.5rem] sm:min-h-[3.5rem]">
                            <span className="text-pink-400">a </span>
                            <span className="dark:text-white">{kata[indexKata].substring(0, indexHuruf)}</span>
                            <span className="garisCursor dark:text-white">|</span>
                        </h2>
                    </div>

                    {/* container introduce */}
                    <div>
                        <p className="text-xs md:text-sm lg:my-6 tracking-wide text-gray-600 dark:text-gray-400">
                            <span className="hidden md:inline">
                            I am a student of SMK Negeri 1 Mondokan, specializing in Computer
                            Network and Telecommunication Engineering. I have a strong interest in the IT field—particularly in
                            programming—with a specific focus on web development.
                            </span>
                            TJKT Student at SMKN 1 Mondokan, specializing in Computer Network & Web Development
                        </p>
                    </div>

                    {/* container medsos & skills */}
                    <div className="flex flex-col gap-4 md:gap-6 pt-2 sm:flex-row sm:justify-between lg:pr-6 lg:pt-5">

                        {/* bagian medsos */}
                        <div>
                            <span className="text-base hidden md:block lg:text-lg dark:text-white tracking-widest">
                                Find with me
                            </span>
                            {/* list icon medsos */}
                            <div className="flex flex-wrap items-center gap-2 sm:gap-4 mt-1 md:mt-4">
                                <a href="https://www.linkedin.com/in/lutfiyahramadhani/" target="_blank"
                                    className="p-1.5 md:p-3 rounded-xl transition-all duration-300 hover:-translate-y-1 bg-linear-to-br from-slate-200 to-white text-gray-700 hover:text-pink-500 shadow-md dark:from-zinc-800 dark:to-zinc-900 dark:text-gray-200 dark:hover:text-pink-400 dark:border dark:border-pink-500/20 dark:shadow-[0_0_15px_1px_rgba(236,72,153,0.35)]">
                                    <svg className="w-5 h-5 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
                                        <path
                                            d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                                    </svg>
                                </a>

                                <a href="#" target="_blank"
                                    className="p-1.5 md:p-3 rounded-xl transition-all duration-300 hover:-translate-y-1 bg-linear-to-br from-slate-200 to-white text-gray-700 hover:text-pink-500 shadow-md dark:from-zinc-800 dark:to-zinc-900 dark:text-gray-200 dark:hover:text-pink-400 dark:border dark:border-pink-500/20 dark:shadow-[0_0_15px_1px_rgba(236,72,153,0.35)]">
                                    <svg className="w-5 h-5 md:w-8 md:h-8" fill="none" stroke="currentColor"
                                        strokeWidth="2" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round"
                                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </a>

                                <a href="https://instagram.com/lutfii.rmdnn" target="_blank"
                                    className="p-1.5 md:p-3 rounded-xl transition-all duration-300 hover:-translate-y-1 bg-linear-to-br from-slate-200 to-white text-gray-700 hover:text-pink-500 shadow-md dark:from-zinc-800 dark:to-zinc-900 dark:text-gray-200 dark:hover:text-pink-400 dark:border dark:border-pink-500/20 dark:shadow-[0_0_15px_1px_rgba(236,72,153,0.35)]">
                                    <svg className="w-5 h-5 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
                                        <path
                                            d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                                    </svg>
                                </a>

                                <a href="#" target="_blank"
                                    className="p-1.5 md:p-3 rounded-xl transition-all duration-300 hover:-translate-y-1 bg-linear-to-br from-slate-200 to-white text-gray-700 hover:text-pink-500 shadow-md dark:from-zinc-800 dark:to-zinc-900 dark:text-gray-200 dark:hover:text-pink-400 dark:border dark:border-pink-500/20 dark:shadow-[0_0_15px_1px_rgba(236,72,153,0.35)]">
                                    <svg className="w-5 h-5 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
                                        <path
                                            d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05 0 1.21.88 2.37 1 2.54.12.17 1.7 2.72 4.21 3.71 2.08.82 2.5.66 2.95.62.45-.04 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.28-.25-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.54-1.34-.76-1.84-.19-.45-.39-.39-.55-.4h-.47z" />
                                    </svg>
                                </a>
                            </div>
                        </div>

                        {/* button connect & cv di mobile */}
                        <div className="md:hidden text-xs flex gap-1.5">
                            <a href="#contact" 
                                onClick={() => setActiveBtn("connect")}
                                className={`${activeBtn === "connect" ? "bg-pink-400 text-white" : "bg-transparent dark:text-white"} py-1 px-2 rounded-lg transition-all duration-300`}>Lets Connect</a>
                            <a href="#"
                                onClick={() => setActiveBtn("cv")}
                                className={`${activeBtn === "cv" ? "bg-pink-400 text-white" : "bg-transparent dark:text-white"} py-1 px-2 rounded-lg transition-all duration-300`}>View CV</a>
                        </div>

                        {/* bagian skills md & lg */}
                        <div className="hidden md:block">
                            <span className="text-sm md:text-base lg:text-lg dark:text-white tracking-widest">
                                Skills & Best on
                            </span>
                            {/* list icon skills */}
                            <div className="flex  flex-wrap items-center gap-3 sm:gap-4 mt-1 md:mt-4">
                                <div title="Tailwind CSS"
                                    className="p-3 rounded-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-linear-to-br from-slate-200 to-white text-gray-700 hover:text-pink-500 shadow-md dark:from-zinc-800 dark:to-zinc-900 dark:text-gray-200 dark:hover:text-pink-400 dark:border dark:border-pink-500/20 dark:shadow-[0_0_15px_1px_rgba(236,72,153,0.35)]">
                                    <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
                                        <path
                                            d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
                                    </svg>
                                </div>

                                <div title="React"
                                    className="p-3 rounded-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-linear-to-br from-slate-200 to-white text-gray-700 hover:text-pink-500 shadow-md dark:from-zinc-800 dark:to-zinc-900 dark:text-gray-200 dark:hover:text-pink-400 dark:border dark:border-pink-500/20 dark:shadow-[0_0_15px_1px_rgba(236,72,153,0.35)]">
                                    <svg className="w-6 h-6 md:w-8 md:h-8" viewBox="-11.5 -10.23174 23 20.46348"
                                        fill="none">
                                        <circle cx="0" cy="0" r="2.05" fill="currentColor" />
                                        <g stroke="currentColor" strokeWidth="1" fill="none">
                                            <ellipse rx="11" ry="4.2" />
                                            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
                                            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
                                        </g>
                                    </svg>
                                </div>

                                <div title="Vanilla JavaScript"
                                    className="p-3 rounded-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer bg-linear-to-br from-slate-200 to-white text-gray-700 hover:text-pink-500 shadow-md dark:from-zinc-800 dark:to-zinc-900 dark:text-gray-200 dark:hover:text-pink-400 dark:border dark:border-pink-500/20 dark:shadow-[0_0_15px_1px_rgba(236,72,153,0.35)]">
                                    <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
                                        <path
                                            d="M3 3h18v18H3V3zm16.525 13.707c-.131-.821-.666-1.511-2.252-2.155-.552-.259-1.165-.438-1.349-.854-.068-.248-.078-.382-.034-.529.113-.484.687-.629 1.137-.495.293.09.563.315.732.676.775-.507.775-.507 1.316-.844-.203-.314-.304-.451-.439-.586-.473-.528-1.103-.798-2.126-.775l-.528.067c-.507.124-.991.395-1.283.754-.855.968-.608 2.655.427 3.354 1.023.765 2.521.933 2.712 1.653.18.878-.652 1.159-1.475 1.058-.607-.136-.945-.439-1.316-1.002l-1.372.788c.157.359.337.517.607.832 1.305 1.316 4.568 1.249 5.153-.754.021-.067.18-.528.056-1.232l.034.049zm-6.737-5.434h-1.686c0 1.453-.007 2.898-.007 4.354 0 .924.047 1.772-.104 2.033-.247.517-.886.451-1.175.359-.293-.146-.448-.349-.623-.641-.047-.078-.082-.146-.095-.146l-1.368.844c.229.473.563.879.994 1.137.641.383 1.502.507 2.404.305.588-.17 1.095-.519 1.358-1.059.384-.697.302-1.553.299-2.509.008-1.541 0-3.083 0-4.635l.003-.042z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* CONTAINER PHOTO */}
                <div className="relative max-w-xs sm:max-w-sm md:max-w-md w-[75%] lg:w-[40%] flex justify-center items-center">
                    <div
                        className="absolute inset-x-2 inset-y-2 shadow-[0_15px_35px_rgba(0,0,0,0.18),0_0_25px_rgba(236,72,153,0.4)] dark:border dark:border-pink-500/30 dark:shadow-[0_0_35px_10px_rgba(244,114,182,0.5)] bg-pink-300 dark:bg-zinc-900 rounded-full">
                    </div>
                    <img 
                        src="/home.png" alt="Photo Full Body"
                        className="relative z-10 w-full h-[90%] max-h-full object-cover object-center px-2 py-2 mt-1  lg:px-6 rounded-[10%]"/>
                </div>
            </div>

            {/* bagian skills sm */}
            <div className="md:hidden mt-6">
                <span className="text-base font-semibold md:text-pink-400 dark:text-white">
                    Skills & Best on
                </span>

                {/* list icon skills new */}
                <div className="flex gap-2 items-center mt-1.5">
                    {techIcons.map((tech) => (
                        <div 
                            key={tech.name}
                            title={tech.name}
                            className="p-2 border border-gray-500/30 rounded-md bg-linear-to-br from-slate-200 to-white">
                            <img 
                                src={tech.src} 
                                alt={tech.name}
                                className="w-6 h-6 shrink-0" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}