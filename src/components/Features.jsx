export default function Features() {
    return (
        <section id="features" className="scroll-mt-4">
            <div className="px-0 py-16 md:py-24 lg:py-28">
                <span className="text-lg lg:text-2xl dark:text-white tracking-wider">FEATURES</span>
                <h2 className="text-4xl md:text-5xl xl:text-6xl font-bold text-pink-400">What I Do</h2>
                <div>
                    <ul className="grid px-5 md:px-0 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
                        {/* CARD 1 */}
                        <li className="flex">
                            <div
                                className="dark:shadow-[0_0_20px_3px_rgba(244,114,182,0.70)] group overflow-hidden hover:bg-linear-to-r hover:from-pink-400 hover:to-pink-200 transition-all duration-300 cursor-pointer flex flex-col justify-between w-full rounded-2xl md:rounded-3xl bg-white pt-4.5 px-5 md:pt-8 md:pb-10 md:px-7 md:px-8 lg:pt-10 shadow-[0_0_10px_rgba(0,0,0,0.1)]">
                                <div>
                                    {/* GAMBAR */}
                                    <div
                                        className="overflow-hidden relative w-18  h-18 md:w-24 md:h-24 block rounded-xl md:rounded-2xl transition-all duration-300 group-hover:-translate-y-2">
                                        <img src="./public/frontendpink.jpg" alt="Frontend"
                                            className="w-full h-full object-cover group-hover:opacity-0 transition-opacity duration-300"/>
                                        <img src="./public/frontend3-removebg.png" alt="Hover"
                                            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"/>
                                    </div>

                                    {/* KELOMPOK TEKS  */}
                                    <div className="transition-transform duration-300 group-hover:-translate-y-2">
                                        <h3
                                            className="text-xl lg:text-2xl mt-3 lg:mt-7 mb-0 font-semibold transition-colors group-hover:text-white">
                                            Frontend Development</h3>
                                        <p className="group-hover:text-white transition-colors">Crafting stunning and
                                            interactive
                                            user interfaces. I optimize visual design and site
                                            responsiveness to deliver a seamless, modern experience for users across all
                                            devices.
                                        </p>
                                    </div>
                                </div>

                                {/* PANAH BAWAH */}
                                <div
                                    className="flex items-center gap-2 text-white font-bold opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                                    <svg xmlns="http://www.w3.org/2000/svg"
                                        className="w-11 h-11 transition-transform duration-300 group-hover:translate-x-1"
                                        fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4"
                                            d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </div>
                            </div>
                        </li>

                        {/* CARD 2 */}
                        <li className="flex">
                            <div
                                className="dark:shadow-[0_0_20px_3px_rgba(244,114,182,0.70)] group overflow-hidden hover:bg-linear-to-r hover:from-pink-400 hover:to-pink-200 transition-all duration-300 cursor-pointer flex flex-col justify-between w-full rounded-2xl md:rounded-3xl bg-white pt-4.5 px-5 md:pt-8 md:pb-10 md:px-7 md:px-8 lg:pt-10 shadow-[0_0_10px_rgba(0,0,0,0.1)]">
                                <div>
                                    {/* GAMBAR */}
                                    <div
                                        className="overflow-hidden relative w-18  h-18 md:w-24 md:h-24 block rounded-xl md:rounded-2xl transition-all duration-300 group-hover:-translate-y-2">
                                        <img src="./public/webdevpink.jpg" alt="Web Development"
                                            className="w-full h-full object-cover group-hover:opacity-0 transition-opacity duration-300"/>
                                        <img src="./public/webdev3-removebg.png" alt="Hover"
                                            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"/>
                                    </div>

                                    {/* KELOMPOK TEKS  */}
                                    <div className="transition-transform duration-300 group-hover:-translate-y-2">
                                        <h3
                                            className="text-xl lg:text-2xl mt-3 lg:mt-7 mb-0 font-semibold transition-colors group-hover:text-white">
                                            Web Development</h3>
                                        <p className="group-hover:text-white transition-colors">Handling everything from the
                                            initial
                                            development process until your project is ready to
                                            go live. I ensure your web application is built on a robust, dynamic, and
                                            reliable
                                            foundation.
                                        </p>
                                    </div>
                                </div>

                                {/* PANAH BAWAH */}
                                <div
                                    className="flex items-center gap-2 text-white font-bold opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                                    <svg xmlns="http://www.w3.org/2000/svg"
                                        className="w-11 h-11 transition-transform duration-300 group-hover:translate-x-1"
                                        fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4"
                                            d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </div>
                            </div>
                        </li>
                        
                        {/* CARD 3  */}
                        <li className="flex">
                            <div
                                className="dark:shadow-[0_0_20px_3px_rgba(244,114,182,0.70)] group overflow-hidden hover:bg-linear-to-r hover:from-pink-400 hover:to-pink-200 transition-all duration-300 cursor-pointer flex flex-col justify-between w-full rounded-2xl md:rounded-3xl bg-white pt-4.5 px-5 md:pt-8 md:pb-10 md:px-7 md:px-8 lg:pt-10 shadow-[0_0_10px_rgba(0,0,0,0.1)]">
                                <div>
                                    {/* GAMBAR */}
                                    <div
                                        className="overflow-hidden relative w-18  h-18 md:w-24 md:h-24 block rounded-xl md:rounded-2xl transition-all duration-300 group-hover:-translate-y-2">
                                        <img src="./public/networkpink.jpg" alt="System Administrator"
                                            className="w-full h-full object-cover group-hover:opacity-0 transition-opacity duration-300"/>
                                        <img src="./public/network3-removebg.png" alt="Hover"
                                            className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"/>
                                    </div>

                                    {/* KELOMPOK TEKS  */}
                                    <div className="transition-transform duration-300 group-hover:-translate-y-2">
                                        <h3
                                            className="text-xl lg:text-2xl mt-3 lg:mt-7 mb-0 font-semibold transition-colors group-hover:text-white">
                                            System Administrator</h3>
                                        <p className="group-hover:text-white transition-colors">Managing and securing your
                                            network
                                            infrastructure comprehensively. From efficient
                                            topology design to stable server configurations, I ensure seamless and
                                            uninterrupted
                                            system operations.
                                        </p>
                                    </div>
                                </div>

                                {/* PANAH BAWAH */}
                                <div
                                    className="flex items-center gap-2 text-white font-bold opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                                    <svg xmlns="http://www.w3.org/2000/svg"
                                        className="w-11 h-11 transition-transform duration-300 group-hover:translate-x-1"
                                        fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4"
                                            d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </div>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    )
}