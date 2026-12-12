import { useState } from "react";

export default function Portofolio() {
    const [portoCard, setPortoCard] = useState("cardFrontend");

    return (
        <section id="portofolio" className="scroll-mt-28 px-3 mb-1.5 md:mb-0 md:px-10">
            <p className="text-base lg:text-xl text-center pt-5 dark:text-white tracking-wider">
                <span className="hidden md:inline">VISIT MY PORTOFOLIO AND </span>KEEP YOUR FEEDBACK
            </p>
            <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-center text-pink-400 m-2">
                My Portofolio
            </h2>
        <ul className="flex flex-wrap justify-center gap-3 lg:gap-5 mt-3 lg:mt-6">
            <li>
                <button onClick={() => setPortoCard('cardFrontend')} 
                    className={`${portoCard === 'cardFrontend' ? "hover:text-white text-white hover:-translate-y-0.5 transition-all bg-linear-to-r from-pink-400 to-pink-200  dark:shadow-pink-500/10" : "dark:text-white dark:shadow-pink-500/10" } hover:text-pink-400  shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] p-3 text-sm md:text-base rounded-full cursor-pointer`}
                >Frontend Developer</button>
            </li>
            <li>
                <button onClick={() => setPortoCard('cardWebDev')} 
                    className={`${portoCard === 'cardWebDev' ? "hover:text-white text-white hover:-translate-y-0.5 transition-all bg-linear-to-r from-pink-400 to-pink-200  dark:shadow-pink-500/10" : "dark:text-white dark:shadow-pink-500/10" } hover:text-pink-400  shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] p-3 text-sm md:text-base rounded-full cursor-pointer`}
                >Web Developer</button>
            </li>
            <li>
                <button onClick={() => setPortoCard('cardSysAdm')} 
                    className={`${portoCard === 'cardSysAdm' ? "hover:text-white text-white hover:-translate-y-0.5 transition-all bg-linear-to-r from-pink-400 to-pink-200  dark:shadow-pink-500/10" : "dark:text-white dark:shadow-pink-500/10" } hover:text-pink-400  shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] p-3 text-sm md:text-base rounded-full cursor-pointer`}
                >System Administrator</button>
            </li>
        </ul>

        {portoCard === 'cardFrontend' && (
            <div id="cardFrontend" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 mb-7 px-2 lg:mt-10 lg:gap-8">
                <div
                    className="hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl px-5 py-6 lg:px-7 lg:py-10 h-full">
                    <img src="./public/project/contoh.jpg" alt="Web Profile" className="rounded-2xl w-full object-cover"/>
                    <ul className="flex justify-between font-medium mt-4 dark:text-white mb-3">
                        <li className="tracking-wider">FRONTEND</li>
                        <li className="flex gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            strokeWidth="1.8" stroke="currentColor" className="w-6 h-6 text-pink-500 transition-colors duration-200 fill-pink-500">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                        <p>2090</p>
                        </li>
                    </ul>
                    <p className="text-xl lg:text-2xl font-semibold dark:text-white">Lorem ipsum dolor sit amet.</p>
                </div>

                <div
                    className="hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl px-5 py-6 lg:px-7 lg:py-10 h-full">
                    <img src="./public/project/contoh.jpg" alt="Web Profile" className="rounded-2xl w-full object-cover"/>
                    <ul className="flex justify-between font-medium mt-4 dark:text-white mb-3">
                        <li className="tracking-wider">FRONTEND</li>
                        <li className="flex gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            strokeWidth="1.8" stroke="currentColor" className="w-6 h-6 text-pink-500 transition-colors duration-200 fill-pink-500">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                        <p>2090</p>
                        </li>
                    </ul>
                    <p className="text-xl lg:text-2xl font-semibold dark:text-white">Lorem ipsum dolor sit amet.</p>
                </div>

                <div
                    className="hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl px-5 py-6 lg:px-7 lg:py-10 h-full">
                    <img src="./public/project/contoh.jpg" alt="Web Profile" className="rounded-2xl w-full object-cover"/>
                    <ul className="flex justify-between font-medium mt-4 dark:text-white mb-3">
                        <li className="tracking-wider">FRONTEND</li>
                        <li className="flex gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            strokeWidth="1.8" stroke="currentColor" className="w-6 h-6 text-pink-500 transition-colors duration-200 fill-pink-500">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                        <p>2090</p>
                        </li>
                    </ul>
                    <p className="text-xl lg:text-2xl font-semibold dark:text-white">Lorem ipsum dolor sit amet.</p>
                </div>
            </div>
        )}
        {portoCard === 'cardWebDev' && (
            <div id="cardWebDev" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 mb-7 px-2 lg:mt-10 lg:gap-8">
                <div
                    className="hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl px-5 py-6 lg:px-7 lg:py-10 h-full">
                    <img src="./public/project/Stock Flow.png" alt="Web Profile" className="rounded-2xl w-full object-cover"/>
                    <ul className="flex justify-between font-medium mt-4 dark:text-white mb-3">
                        <li className="tracking-wide text-xl font-semibold">StockFlow</li>
                        <li className="flex gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            strokeWidth="1.8" stroke="currentColor" className="w-6 h-6 text-pink-500 transition-colors duration-200 fill-pink-500">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                        <p>51226</p>
                        </li>
                    </ul>
                    <p className="text-sm lg:text-base dark:text-white">StockFlow adalah aplikasi web dashboard monitoring inventaris gudang dan pengendalian alokasi modal.</p>
                </div>

                <div
                    className="hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl px-5 py-6 lg:px-7 lg:py-10 h-full">
                    <img src="./public/project/Catatan Pengeluaran.png" alt="Web Profile" className="rounded-2xl w-full object-cover"/>
                    <ul className="flex justify-between font-medium mt-4 dark:text-white mb-3">
                        <li className="tracking-wider text-xl font-semibold">Catatan Pengeluaran</li>
                        <li className="flex gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            strokeWidth="1.8" stroke="currentColor" className="w-6 h-6 text-pink-500 transition-colors duration-200 fill-pink-500">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                        <p>2090</p>
                        </li>
                    </ul>
                    <p className="text-sm lg:text-base dark:text-white">Aplikasi web pencatat dan pelacak pengeluaran harian dengan antarmuka yang ringkas dan modern, untuk membantu pengguna memantau keuangan pribadi sehari-hari secara terstruktur.</p>
                </div>

                <div
                    className="hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl px-5 py-6 lg:px-7 lg:py-10 h-full">
                    <img src="./public/project/contoh.jpg" alt="Web Profile" className="rounded-2xl w-full object-cover"/>
                    <ul className="flex justify-between font-medium mt-4 dark:text-white mb-3">
                        <li className="tracking-wider">WEB DEV</li>
                        <li className="flex gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            strokeWidth="1.8" stroke="currentColor" className="w-6 h-6 text-pink-500 transition-colors duration-200 fill-pink-500">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                        <p>2090</p>
                        </li>
                    </ul>
                    <p className="text-xl lg:text-2xl font-semibold dark:text-white">Lorem ipsum dolor sit amet.</p>
                </div>
            </div>
        )}
        {portoCard === 'cardSysAdm' && (
            <div id="cardSysAdm" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10 mb-7 px-2 lg:mt-10 lg:gap-8">
                <div
                    className="hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl px-5 py-6 lg:px-7 lg:py-10 h-full">
                    <img src="./public/project/contoh.jpg" alt="Web Profile" className="rounded-2xl w-full object-cover"/>
                    <ul className="flex justify-between font-medium mt-4 dark:text-white mb-3">
                        <li className="tracking-wider">SYSTEM ADM</li>
                        <li className="flex gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            strokeWidth="1.8" stroke="currentColor" className="w-6 h-6 text-pink-500 transition-colors duration-200 fill-pink-500">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                        <p>2090</p>
                        </li>
                    </ul>
                    <p className="text-xl lg:text-2xl font-semibold dark:text-white">Lorem ipsum dolor sit amet.</p>
                </div>

                <div
                    className="hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl px-5 py-6 lg:px-7 lg:py-10 h-full">
                    <img src="./public/project/contoh.jpg" alt="Web Profile" className="rounded-2xl w-full object-cover"/>
                    <ul className="flex justify-between font-medium mt-4 dark:text-white mb-3">
                        <li className="tracking-wider">SYSTEM ADM</li>
                        <li className="flex gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            strokeWidth="1.8" stroke="currentColor" className="w-6 h-6 text-pink-500 transition-colors duration-200 fill-pink-500">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                        <p>2090</p>
                        </li>
                    </ul>
                    <p className="text-xl lg:text-2xl font-semibold dark:text-white">Lorem ipsum dolor sit amet.</p>
                </div>

                <div
                    className="hover:scale-103 scale-100 transition-all duration-150 shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] dark:shadow-lg dark:shadow-white/15 rounded-2xl md:rounded-3xl lg:rounded-4xl px-5 py-6 lg:px-7 lg:py-10 h-full">
                    <img src="./public/project/contoh.jpg" alt="Web Profile" className="rounded-2xl w-full object-cover"/>
                    <ul className="flex justify-between font-medium mt-4 dark:text-white mb-3">
                        <li className="tracking-wider">SYSTEM ADMN</li>
                        <li className="flex gap-1.5">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"
                            strokeWidth="1.8" stroke="currentColor" className="w-6 h-6 text-pink-500 transition-colors duration-200 fill-pink-500">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                        </svg>
                        <p>2090</p>
                        </li>
                    </ul>
                    <p className="text-xl lg:text-2xl font-semibold dark:text-white">Lorem ipsum dolor sit amet.</p>
                </div>
            </div>
        )}

    </section>
    );
}
