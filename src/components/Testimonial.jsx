import { useState, useEffect } from "react";

export default function Testimonial() {
    const [testiIndex, setTestiIndex] = useState(0);
    const [testiCard, setTestiCard] = useState(2);
    const totalTesti = 4;

    const testiList = [
        {
            id: 0, 
            name: "Sophia Bennett", 
            text:"Working with this frontend developer was a great experience. They understood my ideas and transformed them into a visually appealing website. The attention to detail and responsive layout made a big difference", 
            shortText:"Excellent work! The website looks fantastic on both desktop and mobile devices.",
            star: "⭐⭐⭐⭐⭐",
            day: "1 days ago",
        },
        {
            id: 1, 
            name:"Alex Morgan", 
            text:"I'm really impressed with the website development service. The design looks clean, modern, and professional. Everything works smoothly, and the overall experience is exactly what I expected. Highly recommended!", 
            shortText:"I'm really impressed with the website development service. The design looks clean, modern, and professional.",
            star: "⭐⭐⭐⭐⭐",
            day: "2 days ago",
        },
        {
            id: 2, 
            name:"Olivia Carter", 
            text:"From start to finish, the process was smooth and enjoyable. The developer was attentive to my needs, delivered a well-organized interface, and made sure the website was easy to navigate.", 
            shortText:"From start to finish, the process was smooth and enjoyable.",
            star: "⭐⭐⭐⭐⭐",
            day: "7 days ago",
        },
        {
            id: 3, 
            name:"Ethan Parker", 
            text:"Excellent work! The website looks fantastic on both desktop and mobile devices. I appreciate the creativity, professionalism, and effort put into every detail. Definitely worth the investment.", 
            shortText:"Excellent work! The website looks fantastic on both desktop and mobile devices. Into every detail.", 
            star: "⭐⭐⭐⭐",
            day: "2 weeks ago",
        }
    ];

    // Logic jumlah card tampil
    useEffect(() => {
        const handleResize = () => {
            setTestiCard(window.innerWidth < 768 ? 1 : 2);
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Logic card yang sedang ditampilkan
    const next = () => setTestiIndex((prev) => (prev + 1) % totalTesti);
    const prev = () => setTestiIndex((prev) => (prev - 1 + totalTesti) % totalTesti);

    const tampil = (index) => {
        for (let i = 0; i < testiCard; i++) {
            if ((testiIndex + i) % totalTesti === index) return true;
        }
        return false;
    };

    return (
        <section id="testimonial" className="scroll-mt-28 md:py-3.5">
            <p className="hidden md:block text-base lg:text-lg text-center pt-5 tracking-wider dark:text-white">WHAT THEY SAY</p>
            <h2 className="hidden md:block text-base md:text-5xl xl:text-6xl font-bold text-left md:text-center md:text-pink-400 md:m-4">Testimonial</h2>
            
            <div className="flex flex-col xl:flex-row items-center gap-y-8 xl:gap-x-10 mt-5 lg:mt-6">

                {/* Card kata di md & lg */}
                <div className="hidden md:block text-center xl:text-left shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                        className="mx-auto xl:mx-0 mb-3 dark:text-white">
                    <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                    <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                    </svg>
                    <h3 className="md:text-3xl dark:text-white">Read reviewers,</h3>
                    <p className="md:text-3xl text-pink-400 font-extrabold">Ride with confidence.</p>
                    <span className="w-40 h-1.5 mt-4 mx-auto xl:mx-0 rounded-xl block bg-gray-300"></span>
                </div>

                {/* Container testi */}
                <div className="flex items-center justify-between md:justify-center w-full">

                    {/* Button prev */}
                    <button onClick={prev}
                        className="p-1.5 md:p-3 rounded-full bg-white dark:bg-zinc-800 text-pink-400 hover:bg-pink-400 hover:text-white shadow-md dark:shadow-[0_0_15px_1px_rgba(236,72,153,0.35)] transition-all duration-300 cursor-pointer shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* Card */}
                    <div className="grid grid-cols-1 md:grid-cols-2 justify-center items-center md:items-start gap-2">
                        {testiList.map((testi, index) => {
                            if (!tampil(index)) return null;

                            return (
                            <div key={testi.id} className="testi-card w-full h-full max-w-100 md:max-w-80 md:p-3 font-sans">
                                <div className="relative bg-white flex-1 justify-between  md:h-[300px] rounded-xl md:rounded-2xl p-3 md:p-5 shadow-sm mb-6
                                after:content-[''] after:absolute after:-bottom-4 after:left-5 
                                after:w-0 after:h-0 after:border-l-0 after:border-r-18 after:border-r-transparent 
                                after:border-t-18 after:border-t-white">
                                    <p className="hidden md:block text-bawah-xs md:text-sm leading-relaxed mb-4">{testi.text}</p>
                                    <p className="md:hidden text-bawah-xs md:text-sm leading-relaxed mb-4">{testi.text}</p>
                                    <div className="text-pink-400 absolute bottom-0 pb-3 text-extra-xs md:text-lg tracking-widest">{testi.star}</div>
                                </div>

                                {/* Profile testi */}
                                <div className="flex items-center md:gap-3 gap-1.5 pl-1 dark:text-white">
                                    <img src="https://i.pravatar.cc/100?img=12" alt="photo profile"
                                        className="w-8 h-8 md:w-14 md:h-14 mt-1 rounded-full object-cover shadow-lg shadow-pink-500/25" />
                                    <div className="flex flex-col">
                                        <span className="font-semibold text-bawah-xs md:text-sm">{testi.name}</span>
                                        <span className="text-extra-xs md:text-xs">{testi.day}</span>
                                    </div>
                                </div>
                            </div>
                            )
                        })}

                    </div>

                    {/* Button next */}
                    <button onClick={next}
                        className="p-1.5 md:p-3 rounded-full bg-white dark:bg-zinc-800 text-pink-400 hover:bg-pink-400 hover:text-white shadow-md dark:shadow-[0_0_15px_1px_rgba(236,72,153,0.35)] transition-all duration-300 cursor-pointer shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-3.5 h-3.5 md:w-6 md:h-6" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>  
    )
}