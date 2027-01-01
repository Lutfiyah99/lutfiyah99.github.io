import { useState } from "react";
import front1 from "../project/contoh.jpg";
import webdev1 from "../project/catatan-pengeluaran.png";
import webdev2 from "../project/stock-flow.png";
import webdev3 from "../project/ruang-kayu.png";
// import sysadmin1 from "../project/contoh.jpg";
import { Dot } from "lucide-react";

export default function Portofolio() {
    const [portoCard, setPortoCard] = useState("cardFrontend");

    const projects = {
        cardFrontend: [
            {
                id: 1,
                name: "Website Portofolio",
                image: front1,
                tech1: "React",
                tech2: "Tailwind CSS",
                like: "999+",
                desc: "Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
            },
            {
                id: 2,
                name: "Company Profile",
                image: front1,
                tech1: "React",
                tech2: "Tailwind CSS",
                like: "999+",
                desc: "Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
            },
            {
                id: 3,
                name: "Resto Menu",
                image: front1,
                tech1: "React",
                tech2: "Tailwind CSS",
                like: "999+",
                desc: "Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
            },
        ],
        cardWebDev: [
            {
                id: 1,
                name: "Catatan Pengeluaran",
                image: webdev1,
                tech1: "Flashk",
                tech2: "Python",
                like: "999+",
                desc: "Aplikasi web pencatat dan pelacak pengeluaran harian dengan antarmuka yang ringkas dan modern, untuk membantu pengguna memantau keuangan pribadi sehari-hari secara terstruktur."
            },
            {
                id: 2,
                name: "StockFlow",
                image: webdev2,
                tech1: "React",
                tech2: "JavaScript",
                like: "999+",
                desc: "StockFlow adalah aplikasi web dashboard monitoring inventaris gudang dan pengendalian alokasi modal."
            },
            {
                id: 3,
                name: "Ruang Kayu",
                image: webdev3,
                tech1: "React",
                tech2: "JavaScript",
                like: "999+",
                desc: "Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
            },
        ],
        // cardSysAdm: [
        //     {
        //         id: 1,
        //         name: "Linux Server Debian 13",
        //         image: sysadmin1,
        //         tech1: "Linux",
        //         tech2: "Debian",
        //         like: "999+",
        //         desc: "Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
        //     },
        //     {
        //         id: 2,
        //         name: "Windows Server",
        //         image: sysadmin1,
        //         tech1: "Linux",
        //         tech2: "Ubuntu",
        //         like: "999+",
        //         desc: "Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
        //     },
        //     {
        //         id: 3,
        //         name: "Cisco Paket Tracer",
        //         image: sysadmin1,
        //         tech1: "Windows",
        //         tech2: "Win11",
        //         like: "999+",
        //         desc: "Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet. Lorem ipsum dolor sit amet."
        //     },
        // ]
    }

    return (
        <section id="portofolio" className="scroll-mt-28 mb-1.5 md:mb-0 md:px-10">
            <p className="hidden md:block text-base lg:text-base text-center pt-5 dark:text-white tracking-wider">VISIT MY PORTOFOLIO AND KEEP YOUR FEEDBACK</p>
            <h2 className="text-base md:text-5xl xl:text-6xl font-semibold md:font-bold text-left md:text-center md:text-pink-400 dark:text-white">My Portofolio</h2>
            
            {/* Button card portofolio */}
            <ul className="flex items-center justify-center gap-1.5 lg:gap-4 mt-1.5 lg:mt-6">
                <li>
                    <button onClick={() => setPortoCard('cardFrontend')} 
                        className={`${portoCard === 'cardFrontend' ? "hover:text-white text-white hover:-translate-y-0.5 transition-all bg-pink-400  dark:shadow-pink-500/10" : "dark:text-white dark:shadow-pink-500/10" } hover:text-pink-400  shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] py-1 px-3 md:p-2.5 text-xs md:text-base rounded-lg md:rounded-2xl flex gap-1 cursor-pointer`}
                    >Frontend<span className="hidden md:block">Developer</span></button>
                </li>
                <li>
                    <button onClick={() => setPortoCard('cardWebDev')} 
                        className={`${portoCard === 'cardWebDev' ? "hover:text-white text-white hover:-translate-y-0.5 transition-all bg-pink-400  dark:shadow-pink-500/10" : "dark:text-white dark:shadow-pink-500/10" } hover:text-pink-400  shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] py-1 px-3 md:p-2.5 text-xs md:text-base rounded-lg md:rounded-2xl flex cursor-pointer`}
                    >Web Dev<span className="hidden md:block">eloper</span></button>
                </li>
                {/* <li>
                    <button onClick={() => setPortoCard('cardSysAdm')} 
                        className={`${portoCard === 'cardSysAdm' ? "hover:text-white text-white hover:-translate-y-0.5 transition-all bg-pink-400 dark:shadow-pink-500/10" : "dark:text-white dark:shadow-pink-500/10" } hover:text-pink-400  shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] py-1 px-3 md:p-2.5 text-xs md:text-base rounded-lg md:rounded-2xl cursor-pointer`}
                    ><span className="block md:hidden">Sys Admin</span><span className="hidden md:block">System Administrator</span></button>
                </li> */}
            </ul>

            {/* Card portofolio */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 mt-3 px-6 lg:mt-10 lg:gap-8">
                {projects[portoCard].map((project) => (
                    <div key={project.id}
                        className="hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-xl md:rounded-3xl lg:rounded-4xl px-3 py-6 lg:px-5 lg:py-7 md:h-full h-[95%] m-auto w-full">
                            <img src={project.image} alt={project.name} 
                                className="rounded-lg md:rounded-2xl aspect-video w-full object-top object-cover"/>
                            <ul className="flex justify-between items-center font-medium mt-2 md:mt-4 mb-2.5 md:mb-3 dark:text-white">
                                <li className="tracking-wide text-sm font-semibold md:text-base md:tracking-wider">{project.name}</li>
                                <li className="flex md:hidden items-center text-bawah-xs bg-pink-200/50 py-0 px-2 rounded-lg">{project.tech1}<Dot/>{project.tech2}</li>
                            </ul>
                            {/* Button di mobile */}
                            <div className="flex gap-2 block md:hidden text-extra-xs lg:text-2xl text-center dark:text-white">
                                <a className="border p-1 rounded-lg w-full border-gray-500">Github</a>
                                <a className="border p-1 rounded-lg w-full border-gray-500">View</a>
                            </div>
                            {/* Penjelasan project di tablet & laptop */}
                            <p className="text-sm hidden md:block">{project.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}
