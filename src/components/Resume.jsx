import { useState } from "react";

export default function Resume() {
    const [resumeCard, setResumeCard] = useState('cardEducation');

    return (
        <section id="resume" className="scroll-mt-20 py-4 md:py-7 px-4 mb-1.5 md:mb-0 md:px-10">
            <p className="text-base lg:text-xl text-center pt-3  md:pt-5 tracking-wider dark:text-white">EXPERIENCE</p>
            <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-center text-pink-400 mb-3 mt-1 md:m-4">My Resume</h2>
            <ul className="flex flex-wrap justify-center items-center gap-3 lg:gap-4 mt-3 lg:mt-6">
                <li>
                    <button onClick={() => setResumeCard('cardEducation')} 
                    className={`${resumeCard === 'cardEducation' ? "hover:text-white text-white hover:-translate-y-0.5 transition-all bg-linear-to-r from-pink-400 to-pink-200  dark:shadow-pink-500/10" : "dark:text-white dark:shadow-pink-500/10" } hover:text-pink-400  shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] p-3 text-sm md:text-base rounded-lg cursor-pointer`}
                    >Education</button>
                </li>
                <li>
                    <button onClick={() => setResumeCard('cardSkills')} 
                    className={`${resumeCard === 'cardSkills' ? "hover:text-white text-white hover:-translate-y-0.5 transition-all bg-linear-to-r from-pink-400 to-pink-200  dark:shadow-pink-500/10" : "dark:text-white dark:shadow-pink-500/10" } hover:text-pink-400  shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] p-3 text-sm md:text-base rounded-lg cursor-pointer`}
                    >Skills</button>
                </li>
                <li>
                    <button onClick={() => setResumeCard('cardCertification')} 
                    className={`${resumeCard === 'cardCertification' ? "hover:text-white text-white hover:-translate-y-0.5 transition-all bg-linear-to-r from-pink-400 to-pink-200  dark:shadow-pink-500/10" : "dark:text-white dark:shadow-pink-500/10" } hover:text-pink-400  shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] p-3 text-sm md:text-base rounded-lg cursor-pointer`}
                    >Certification</button>
                </li>
            </ul>

            {resumeCard === 'cardEducation' && (
                <div id="cardEducation" className="relative ml-2 mt-7 lg:ml-5 lg:mt-10 border-l-2 border-black dark:border-gray-400 pl-8.75">
                    {/* Item 1 */}
                    <div className="relative mb-7.5">
                        <span
                            className="absolute -left-10.5 top-6.25 z-10 h-3 w-3 rounded-full border-[3px] border-white bg-pink-500 ring-2 ring-pink-500 transition-all duration-300"></span>
                        <span className="absolute -left-8.75 top-7.5 z-0 h-0.5 w-8.75 bg-pink-400"></span>

                        <div
                            className="relative rounded-xl bg-linear-to-r from-pink-400 to-pink-200 p-4 lg:p-7.5 text-white shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] shadow-lg shadow-pink-500/25">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h3 className="text-base lg:text-xl font-bold">Networking and Computer Engineering</h3>
                                <span className="rounded bg-pink-300 px-2.5 py-1 text-xs font-semibold">89,9</span>
                            </div>
                            <p className="mt-1 text-sm text-white/80">SMK Negeri 1 Mondokan (2025 - 2028)</p>
                            <p className="mt-4 text-sm leading-relaxed text-white/90">
                                IT background specializing in network infrastructure development, computer systems
                                design, and performance optimization.
                            </p>
                        </div>
                    </div>

                    {/* Item 2 */}
                    <div className="relative mb-7.5">
                        <span
                            className="absolute -left-10.5 top-6.25 z-10 h-3 w-3 rounded-full border-[3px] border-white bg-pink-500 ring-2 ring-pink-500 transition-all duration-300"></span>
                        <span className="absolute -left-8.75 top-7.5 z-0 h-0.5 w-8.75 bg-pink-400"></span>

                        <div
                            className="relative rounded-xl p-4 lg:p-7.5 text-black bg-[#ECF0F3] shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] shadow-lg shadow-pink-500/25">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <h3 className="text-base lg:text-xl font-bold">Frontend & Web Developer</h3>
                                <span className="rounded bg-pink-100 px-2.5 py-1 text-xs font-semibold text-pink-500">80,5</span>
                            </div>
                            <p className="mt-1 text-sm text-black">SMK Negeri 1 Mondokan (2026 - Now)</p>
                            <p className="mt-4 text-sm leading-relaxed text-black">IT background with a focus on frontend development, web architecture, responsive design, and user-centered experiences.</p>
                        </div>
                    </div>
                </div>
            )}
            {resumeCard === 'cardSkills' && (
                <div id="cardSkills" className="mt-7 px-1.5 md:px-0 lg:mt-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
                    {/* CARD SKILL DEV */}
                        <div className="block w-full">
                            <p className="text-md mb-3 text-pink-400 tracking-wider">FEATURE</p>
                            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold dark:text-white">Development Skills
                            </h3>
                            <div>
                                <ul
                                    className="flex justify-between dark:text-white text-base lg:text-lg font-medium mt-6 lg:mt-8">
                                    <li className="tracking-widest">HTML</li>
                                    <li>100%</li>
                                </ul>
                                <span
                                    className="block w-full h-3 rounded-3xl border-2 border-gray-400 overflow-hidden"><span
                                        className="block w-full h-full rounded-3xl bg-linear-to-r from-pink-400 to-pink-200"></span></span>
                            </div>
                            <div>
                                <ul
                                    className="flex justify-between dark:text-white text-base lg:text-lg font-medium mt-6 lg:mt-8">
                                    <li className="tracking-widest">CSS</li>
                                    <li>98%</li>
                                </ul>
                                <span
                                    className="block w-full h-3 rounded-3xl border-2 border-gray-400 overflow-hidden"><span
                                        className="block w-[98%] h-full rounded-3xl bg-linear-to-r from-pink-400 to-pink-200"></span></span>
                            </div>
                            <div>
                                <ul
                                    className="flex justify-between dark:text-white text-base lg:text-lg font-medium mt-6 lg:mt-8">
                                    <li className="tracking-widest">JavaScript</li>
                                    <li>85%</li>
                                </ul>
                                <span
                                    className="block w-full h-3 rounded-3xl border-2 border-gray-400 overflow-hidden"><span
                                        className="block w-[85%] h-full rounded-3xl bg-linear-to-r from-pink-400 to-pink-200"></span></span>
                            </div>
                            <div>
                                <ul
                                    className="flex justify-between dark:text-white text-base lg:text-lg font-medium mt-6 lg:mt-8">
                                    <li className="tracking-widest">Tailwind</li>
                                    <li>90%</li>
                                </ul>
                                <span
                                    className="block w-full h-3 rounded-3xl border-2 border-gray-400 overflow-hidden"><span
                                        className="block w-[90%] h-full rounded-3xl bg-linear-to-r from-pink-400 to-pink-200"></span></span>
                            </div>
                            <div>
                                <ul
                                    className="flex justify-between dark:text-white text-base lg:text-lg font-medium mt-6 lg:mt-8">
                                    <li className="tracking-widest">React</li>
                                    <li>70%</li>
                                </ul>
                                <span
                                    className="block w-full h-3 rounded-3xl border-2 border-gray-400 overflow-hidden"><span
                                        className="block w-[70%] h-full rounded-3xl bg-linear-to-r from-pink-400 to-pink-200"></span></span>
                            </div>
                        </div>

                        {/* CARD SKILL NETWORK */}
                        <div className="block w-full">
                            <p className="text-md mb-3 text-pink-400 tracking-wider">FEATURE</p>
                            <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold dark:text-white">Administrator Skills
                            </h3>
                            <div>
                                <ul
                                    className="flex justify-between dark:text-white text-base lg:text-lg font-medium mt-6 lg:mt-8">
                                    <li className="tracking-widest">DHCP Service</li>
                                    <li>100%</li>
                                </ul>
                                <span
                                    className="block w-full h-3 rounded-3xl border-2 border-gray-400 overflow-hidden"><span
                                        className="block w-full h-full rounded-3xl bg-linear-to-r from-pink-400 to-pink-200"></span></span>
                            </div>
                            <div>
                                <ul
                                    className="flex justify-between dark:text-white text-base lg:text-lg font-medium mt-6 lg:mt-8">
                                    <li className="tracking-widest">DNS Service</li>
                                    <li>95%</li>
                                </ul>
                                <span
                                    className="block w-full h-3 rounded-3xl border-2 border-gray-400 overflow-hidden"><span
                                        className="block w-[95%] h-full rounded-3xl bg-linear-to-r from-pink-400 to-pink-200"></span></span>
                            </div>
                            <div>
                                <ul
                                    className="flex justify-between dark:text-white text-base lg:text-lg font-medium mt-6 lg:mt-8">
                                    <li className="tracking-widest">Web Server Service</li>
                                    <li>70%</li>
                                </ul>
                                <span
                                    className="block w-full h-3 rounded-3xl border-2 border-gray-400 overflow-hidden"><span
                                        className="block w-[70%] h-full rounded-3xl bg-linear-to-r from-pink-400 to-pink-200"></span></span>
                            </div>
                            <div>
                                <ul
                                    className="flex justify-between dark:text-white text-base lg:text-lg font-medium mt-6 lg:mt-8">
                                    <li className="tracking-widest">Linux Environment</li>
                                    <li>60%</li>
                                </ul>
                                <span
                                    className="block w-full h-3 rounded-3xl border-2 border-gray-400 overflow-hidden"><span
                                        className="block w-[60%] h-full rounded-3xl bg-linear-to-r from-pink-400 to-pink-200"></span></span>
                            </div>
                            <div>
                                <ul
                                    className="flex justify-between dark:text-white text-base lg:text-lg font-medium mt-6 lg:mt-8">
                                    <li className="tracking-widest">Windows Environment</li>
                                    <li>70%</li>
                                </ul>
                                <span
                                    className="block w-full h-3 rounded-3xl border-2 border-gray-400 overflow-hidden"><span
                                        className="block w-[70%] h-full rounded-3xl bg-linear-to-r from-pink-400 to-pink-200"></span></span>
                            </div>
                        </div>
                </div>
            )}
            {resumeCard === 'cardCertification' && (
                <div id="cardCertification" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 mb-7 px-2 lg:mt-10 lg:gap-8">
                    <div
                        className="p-4 flex flex-col hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl h-full">
                        <img src="./public/certifications/js2.png" alt="Web Profile" className="rounded-2xl w-full h-[55%] object-cover"/>
                        <ul className="dark:text-white px-4 py-5 flex flex-col gap-2.5">
                            <li className="tracking-wide font-semibold text-md md:text-lg">JavaScript Essentials 2</li>
                            <li className="dark:text-white text-gray-500 text-base md:text-md">by Cisco Networking Academy in collaboration with the JS Institute.</li>
                            <li>
                                <a href="https://www.linkedin.com/in/lutfiyahramadhani/overlay/Certifications/1309786423/treasury/?profileId=ACoAAGfumfMB4mHWK-d9gd5wkwcYhvOpKrNLw4U" className="absolute bottom-4 right-6">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokWidth="1.5" stroke="currentColor" class="size-5 md:size-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                                    </svg>
                                </a>
                            </li>
                        </ul>
                    </div>   

                    <div
                        className="p-4 flex flex-col hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl h-full">
                        <img src="./public/certifications/linux.png" alt="Web Profile" className="rounded-2xl w-full h-[55%] object-cover"/>
                        <ul className="dark:text-white px-4 py-5 flex flex-col gap-2.5">
                            <li className="tracking-wide font-semibold  text-md md:text-lg">Linux Fundamentals</li>
                            <li className="dark:text-white text-gray-500 text-base md:text-md">by Aguna Course.</li>
                            <li>
                                <a href="#" className="absolute bottom-4 right-6">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokWidth="1.5" stroke="currentColor" class="size-5 md:size-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                                    </svg>
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div
                        className="p-4 flex flex-col hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl h-full">
                        <img src="./public/certifications/js1.png" alt="Web Profile" className="rounded-2xl w-full h-[55%] object-cover"/>
                        <ul className="dark:text-white px-4 py-5 flex flex-col gap-2.5">
                            <li className="tracking-wide font-semibold text-md md:text-lg">JavaScript Essentials 1</li>
                            <li className="dark:text-white text-gray-500  text-md md:text-lg">by Cisco Networking Academy in collaboration with the JS Institute.</li>
                            <li>
                                <a href="https://www.linkedin.com/in/lutfiyahramadhani/overlay/Certifications/1263446907/treasury/?profileId=ACoAAGfumfMB4mHWK-d9gd5wkwcYhvOpKrNLw4U" className="absolute bottom-4 right-6">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokWidth="1.5" stroke="currentColor" class="size-5 md:size-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                                    </svg>
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div
                        className="p-4 flex flex-col hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl h-full">
                        <img src="./public/certifications/pythonDicoding.png" alt="Web Profile" className="rounded-2xl w-full h-[55%] object-cover"/>
                        <ul className="dark:text-white px-4 py-5 flex flex-col gap-2.5">
                            <li className="tracking-wide font-semibold  text-md md:text-lg">Start Progamming with Python</li>
                            <li className="dark:text-white text-gray-500 text-base md:text-md">by Dicoding Indonesia.</li>
                            <li>
                                <a href="#" className="absolute bottom-4 right-6">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokWidth="1.5" stroke="currentColor" class="size-5 md:size-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                                    </svg>
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div
                        className="p-4 flex flex-col hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl h-full">
                        <img src="./public/certifications/python.png" alt="Web Profile" className="rounded-2xl w-full h-[55%] object-cover"/>
                        <ul className="dark:text-white px-4 py-5 flex flex-col gap-2.5">
                            <li className="tracking-wide font-semibold text-md md:text-lg">Python Essentials 1</li>
                            <li className="dark:text-white text-gray-500 text-base md:text-md">by Cisco Networking Academy in collaboration with the Python Institute.</li>
                            <li>
                                <a href="https://www.linkedin.com/in/lutfiyahramadhani/overlay/Certifications/840218136/treasury/?profileId=ACoAAGfumfMB4mHWK-d9gd5wkwcYhvOpKrNLw4U" className="absolute bottom-4 right-6">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokWidth="1.5" stroke="currentColor" class="size-5 md:size-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                                    </svg>
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div
                        className="p-4 flex flex-col hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl h-full">
                        <img src="./public/certifications/aiAsean.png" alt="Web Profile" className="rounded-2xl w-full h-[55%] object-cover"/>
                        <ul className="dark:text-white px-4 py-5 flex flex-col gap-2.5">
                            <li className="tracking-wide font-semibold text-md md:text-lg">AI Learning</li>
                            <li className="dark:text-white text-gray-500 text-base md:text-md">by ASEAN Fundation.</li>
                            <li>
                                <a href="#" className="absolute bottom-4 right-6">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokWidth="1.5" stroke="currentColor" class="size-5 md:size-6">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 0 0 3 8.25v10.5A2.25 2.25 0 0 0 5.25 21h10.5A2.25 2.25 0 0 0 18 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                                    </svg>
                                </a>
                            </li>
                        </ul>
                    </div>    
                </div>
            )}
        </section>
    )
}