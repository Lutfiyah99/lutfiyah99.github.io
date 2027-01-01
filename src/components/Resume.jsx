import { useState } from "react";
import cert1  from "../certifications/js2.png";
import cert2 from "../certifications/python1.png";
import cert3 from "../certifications/aiAsean.png";
import { SquareArrowUpRightExit } from "lucide-react";

export default function Resume() {
    const [resumeCard, setResumeCard] = useState('cardEducation');

    const cards = {
        cardEducation: [
            {
                id: 1,
                name: "Networking and Computer Engineering",
                nilai: "89,9",
                tempat: "SMK Negeri 1 Mondokan (2025 - Now)",
                penjelasan: "IT background specializing in network infrastructure development, computer systems design, and performance optimization."
            },
            {
                id: 2,
                name: "Frontend & Web Developer",
                nilai: "80,5",
                tempat: "SMK Negeri 1 Mondokan (2025 - Now)",
                penjelasan: "IT background with a focus on frontend development, web architecture, responsive design, and user-centered experiences."
            },
        ],
        cardCertification: [
            {
                id: 1,
                name: "JavaScript Essentials 2",
                by: "by Cisco Networking Academy in collaboration with the JS Institute.",
                image: cert1,
            },
            {
                id: 2,
                name: "Python Essentials 1",
                by: "by Cisco Networking Academy in collaboration with the Python Institute.",
                image: cert2,
            },
            {
                id: 3,
                name: "AI Learning",
                by: "by ASEAN Fundation.",
                image: cert3,
            }
        ]
    }

    return (
        <section id="resume" className="scroll-mt-20 py-6 md:pt-15 md:py-7 px-4 md:px-10">
            <p className="hidden md:block text-base lg:text-lg text-center pt-3 md:pt-5 tracking-wider dark:text-white">EXPERIENCE</p>
            <h2 className="text-base md:text-5xl xl:text-6xl font-semibold md:font-bold text-left md:text-center md:text-pink-400 dark:text-white mb-1 mt-1 md:m-4">My Resume</h2>
            <ul className="flex flex-wrap justify-center items-center gap-3 lg:gap-4 mt-0 lg:mt-6">
                <li>
                    <button onClick={() => setResumeCard('cardEducation')} 
                    className={`${resumeCard === 'cardEducation' ? "text-pink-500 hover:-translate-y-0.5 transition-all border-b-2 p-2 border-pink-400" : "dark:text-white border-b-2 py-2 px-0.5 hover:border-pink-400 border-gray-200" } hover:text-pink-400 text-sm md:text-base cursor-pointer`}
                    >Education</button>
                </li>
                <li>
                    <button onClick={() => setResumeCard('cardSkills')} 
                    className={`${resumeCard === 'cardSkills' ? "text-pink-500 hover:-translate-y-0.5 transition-all border-b-2 p-2 border-pink-400" : "dark:text-white border-b-2 py-2 px-0.5 hover:border-pink-400 border-gray-200" } hidden md:block hover:text-pink-400 text-sm md:text-base cursor-pointer`}
                    >Skills</button>
                </li>
                <li>
                    <button onClick={() => setResumeCard('cardCertification')} 
                    className={`${resumeCard === 'cardCertification' ? "text-pink-500 hover:-translate-y-0.5 transition-all border-b-2 p-2 border-pink-400" : "dark:text-white border-b-2 py-2 px-0.5 hover:border-pink-400 border-gray-200" } hover:text-pink-400 text-sm md:text-base cursor-pointer`}
                    >Certification</button>
                </li>
            </ul>

            {/* Card education */}
            {resumeCard === 'cardEducation' && (
                <div className="relative ml-2 mt-7 lg:ml-5 lg:mt-10 border-l-2 border-black dark:border-gray-400 pl-8.75">
                    {cards[resumeCard].map((card) => (
                        <div key={card.id} className="relative mb-2 md:mb-4">
                            <span
                                className="absolute -left-10.5 top-6.25 z-10 h-3 w-3 rounded-full border-[3px] border-white bg-pink-500 ring-2 ring-pink-500 transition-all duration-300"></span>
                            <span className="absolute -left-8.75 top-7.5 z-0 h-0.5 w-8.75 bg-pink-400"></span>

                            {/* bagian teks */}
                            <div
                                className="relative rounded-xl bg-pink-300 p-2.5 lg:p-7.5 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] shadow-lg shadow-pink-500/25">
                                <div className="flex flex-nowrap items-center justify-between gap-1.5 mb-1.5">
                                    <h3 className="text-xs lg:text-xl font-bold">{card.name}</h3>
                                    <span className="rounded bg-white px-2 py-0.5 text-bawah-xs md:text-sm font-semibold">{card.nilai}</span>
                                </div>
                                <p className="mt-1 text-bawah-xs md:text-sm">{card.tempat}</p>
                                <p className="mt-2 text-bawah-xs leading-relaxed md:text-xs">{card.penjelasan}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {resumeCard === 'cardSkills' && (
                <div id="cardSkills" className="mt-7 px-1.5 md:px-0 lg:mt-10 w-full grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14">
                    {/* CARD SKILL DEV */}
                        <div className="block w-full">
                            <p className="text-base mb-3 text-pink-400 tracking-wider">FEATURE</p>
                            <h3 className="text-2xl md:text-2xl lg:text-3xl font-bold dark:text-white">Development Skills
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
                            <p className="text-base mb-3 text-pink-400 tracking-wider">FEATURE</p>
                            <h3 className="text-2xl md:text-2xl lg:text-3xl font-bold dark:text-white">Administrator Skills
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

            {/* Card certification */}
            {resumeCard === 'cardCertification' && (
                <div className="flex overflow-x-auto snap-x snap-mandatory items-stretch md:grid md:grid-cols-3 md:overflow-visible gap-3 md:gap-5 mt-6 pb-4 px-0 md:px-2 lg:mt-10">
                    {cards[resumeCard].map((cardcert) => (
                        <div key={cardcert.id} className="w-[72%] md:w-full snap-start shrink-0 flex flex-col  justify-between p-2 md:p-4 rounded-2xl bg-white shadow-md">
                            <img src={cardcert.image} 
                                alt={cardcert.name} 
                                className="rounded-lg md:rounded-2xl border border-slate-300 p-1 w-full h-32 md:h-44 object-top object-cover"/>

                            {/* bagian teks */}
                            <ul className="px-2 pt-3 md:px-4 md:py-5 flex flex-1 flex-col gap-0.5 md:gap-2">
                                <li className="tracking-wide font-semibold text-sm md:text-lg">{cardcert.name}</li>
                                <li className="text-gray-500 mb-1.5 text-bawah-xs md:text-sm">{cardcert.by}</li>
                                <li className="self-end pt-2 mt-auto">
                                    <a href="https://www.linkedin.com/in/lutfiyahramadhani/overlay/Certifications/1309786423/treasury/?profileId=ACoAAGfumfMB4mHWK-d9gd5wkwcYhvOpKrNLw4U">
                                        <SquareArrowUpRightExit className="w-4 h-4 md:w-5 md:h-5 shrink-0" />
                                    </a>
                                </li>
                            </ul>
                        </div>
                    ))}
                </div>
            )}
        </section>
    )
}