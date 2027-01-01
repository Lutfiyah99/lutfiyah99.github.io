import { useState } from "react";

export default function Contact() {
    const [kirim, setKirim] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setKirim(true);

        const formData = new FormData(e.target);
        
        try {
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData,
            });

            const res = await response.json();
            
            if (response.status === 200) {
                e.target.reset()
                alert('Pesan berhasil dikirim!')
            } else {
                alert('Terjadi kesalahan: ' + res.message)
            }
        } catch (error) {
            console.error(error);
            alert('Gagal mengirim pesan. Silakan coba lagi nanti.')
        } finally {
            setKirim(false);
        }
    }
    
    return (
        <section id="contact" className="-scroll-mt-28">
            <div className="md:px-3.5 pt-5 pb-5 lg:pt-20">
                <p className="hidden md:block md:text-lg text-center pt-3 tracking-wider dark:text-white">CONTACT</p>
                <h2 className="hidden md:block md:text-5xl xl:text-6xl font-bold text-center text-pink-400 m-2">Contact With
                    Me</h2>

                {/* 2 CARD HORIZONTAL */}
                <div className="flex flex-col lg:flex-row md:gap-8 lg:mt-0 md:p-10">

                    {/* Card info di md & lg */}
                    <div
                        className="hidden md:block dark:shadow-[0_0_20px_3px_rgba(244,114,182,0.70)] block w-full lg:w-[45%] bg-[#ECF0F3] shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] rounded-3xl py-5 px-4 lg:p-10">
                        <h3 className="text-xl lg:text-2xl font-extrabold mt-2 lg:mt-8">Lutfiyah Ramadhani</h3>
                        <h4 className="text-lg lg:text-xl mt-2 tracking-widest text-pink-300">Frontend and Web Developer</h4>
                        <p className="text-base lg:text-base my-7">I am available for freelance work.
                            Connect with me via and call
                            in to
                            my account.</p>
                        <ul className="text-base lg:text-base mb-20 wrap-break-words">
                            <li>Phone: +6285 6421 8965</li>
                            <li>Email: lutfyy@gmail.com</li>
                        </ul>
                        <span className="text-base lg:text-base tracking-widest">
                            FIND WITH ME
                        </span>
                        <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-1 md:mt-4">

                            {/* <!-- 1. LinkedIn --> */}
                            <a href="https://linkedin.com/in/lutfiyahramadhani/" target="_blank"
                                className="p-3 rounded-xl transition-all duration-300 hover:-translate-y-1 bg-linear-to-br from-slate-200 to-white text-gray-700 hover:text-black shadow-md">
                                <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                                </svg>
                            </a>

                            {/* <!-- 2. Email --> */}
                            <a href="#" target="_blank"
                                className="p-3 rounded-xl transition-all duration-300 hover:-translate-y-1 bg-linear-to-br from-slate-200 to-white text-gray-700 hover:text-black shadow-md">
                                <svg className="w-6 h-6 md:w-8 md:h-8" fill="none" stroke="currentColor" strokeWidth="2"
                                    viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round"
                                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </a>

                            {/* <!-- 3. Instagram --> */}
                            <a href="https://instagram.com/lutfii.rmdnn/" target="_blank"
                                className="p-3 rounded-xl transition-all duration-300 hover:-translate-y-1 bg-linear-to-br from-slate-200 to-white text-gray-700 hover:text-black shadow-md">
                                <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                                </svg>
                            </a>

                            {/* <!-- 4. WhatsApp --> */}
                            <a href="#" target="_blank" 
                                className="p-3 rounded-xl transition-all duration-300 hover:-translate-y-1 bg-linear-to-br from-slate-200 to-white text-gray-700 hover:text-black shadow-md">
                                <svg className="w-6 h-6 md:w-8 md:h-8" fill="currentColor" viewBox="0 0 24 24">
                                    <path
                                        d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23-1.48 0-2.93-.39-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.188 8.188 0 0 1-1.26-4.38c.01-4.54 3.7-8.24 8.25-8.24M8.53 7.33c-.16 0-.43.06-.66.31-.22.25-.86.84-.86 2.05 0 1.21.88 2.37 1 2.54.12.17 1.7 2.72 4.21 3.71 2.08.82 2.5.66 2.95.62.45-.04 1.45-.59 1.66-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.28-.25-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.29.18-.53.06-.25-.12-1.04-.38-1.98-1.22-.73-.65-1.23-1.46-1.37-1.7-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43-.06-.12-.54-1.34-.76-1.84-.19-.45-.39-.39-.55-.4h-.47z" />
                                </svg>
                            </a>

                        </div>
                    </div>

                    {/* <!-- Card form --> */}
                    <form onSubmit={handleSubmit}
                        className="md:dark:shadow-[0_0_20px_3px_rgba(244,114,182,0.70)] block w-full lg:w-[55%] bg-white border-2 md:border-0 border-pink-400/50 md:bg-[#ECF0F3] shadow-lg md:shadow-[-10px_-10px_20px_#FFFFFF,10px_10px_20px_#D1D9E6] rounded-xl md:rounded-3xl p-3 lg:p-10">

                        <input type="hidden" name="access_key" value="e607a06e-1948-453a-bf90-a3e5b07499e8"/>

                        <ul className="flex flex-col md:flex-row w-full gap-3 md:gap-5 text-extra-xs md:text-sm">
                            <li className="flex flex-col w-full gap-1 md:gap-3">
                                <label for="nama" className="tracking-widest text-gray-600">YOUR NAME</label>
                                <input type="text" name="nama" id="nama" required
                                    className="focus:outline-2 w-full focus:outline-pink-300 bg-[#ECF0F3] md:bg-white border-none border-[#e2e8f0] shadow-[inset_2px_2px_5px_rgba(0,0,0,0.03)] rounded-lg md:rounded-xl p-1 md:p-4"/>
                            </li>
                            <li className="hidden md:flex flex-col w-full gap-1 md:gap-3">
                                <label for="nomor" className="tracking-widest text-gray-600">PHONE NUMBER</label>
                                <input type="tel" name="nomor" id="nomor" required
                                    className="focus:outline-2 w-full focus:outline-pink-100 bg-[#ECF0F3] md:bg-white border-none border-[#e2e8f0] shadow-[inset_2px_2px_5px_rgba(0,0,0,0.03)] rounded-lg md:rounded-xl p-1 md:p-4"/>
                            </li>
                        </ul>
                        <ul>
                            <li className="flex flex-col w-full mt-2.5 gap-1 md:gap-3 text-extra-xs md:text-sm">
                                <label for="email" className="tracking-widest text-gray-600">EMAIL</label>
                                <input type="email" name="email" id="email" required autocomplete="email"
                                    className="focus:outline-2 focus:outline-pink-100 bg-[#ECF0F3] md:bg-white border-none border-[#e2e8f0] shadow-[inset_2px_2px_5px_rgba(0,0,0,0.03)] rounded-lg md:rounded-xl p-1 md:p-4"/>
                            </li>
                            <li className="flex flex-col w-full mt-2.5 gap-1 md:gap-3 text-extra-xs md:text-sm">
                                <label for="pesan" className="tracking-widest text-gray-600">YOUR MESSAGE</label>
                                <textarea name="pesan" id="pesan" rows="4" required
                                    className="custom-scrollbar resize-none focus:outline-2 focus:outline-pink-100 bg-[#ECF0F3] md:bg-white border-none border-[#e2e8f0] shadow-[inset_2px_2px_5px_rgba(0,0,0,0.03)] rounded-lg md:rounded-xl p-1 md:p-4 resize-y"></textarea>
                            </li>
                            <li><button type="submit" 
                                    className="bg-pink-400 text-white text-extra-xs md:text-base p-1.5 md:p-5 mt-4 lg:mt-10 w-full font-semibold rounded-xl md:rounded-2xl tracking-wider hover:cursor-pointer active:cursor-progress">
                                        {kirim ? 'SENDING...' : 'SEND MESSAGE'}
                                    </button>
                            </li>
                        </ul>
                    </form>

                </div>
            </div>

        </section>
    )
}