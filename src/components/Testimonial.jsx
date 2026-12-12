import { useState, useEffect } from "react";

export default function Testimonial() {
    const [testiIndex, setTestiIndex] = useState(0);
    const [testiCard, setTestiCard] = useState(2);
    const totalTesti = 4;

    const testiList = [
        {id: 0, name: "Sophia Bennett", text:"Working with this frontend developer was a great experience. They understood my ideas and transformed them into a visually appealing website. The attention to detail and responsive layout made a big difference", star:"★★★★★", day:"10 week ago"},
        {id: 1, name:"Alex Morgan", text:"I'm really impressed with the website development service. The design looks clean, modern, and professional. Everything works smoothly, and the overall experience is exactly what I expected. Highly recommended!", star:"★★★★", day:"9 week ago"},
        {id: 2, name:"Olivia Carter", text:"From start to finish, the process was smooth and enjoyable. The developer was attentive to my needs, delivered a well-organized interface, and made sure the website was easy to navigate. I'm very satisfied with the result!", star:"★★★", day:"5 week ago"},
        {id: 3, name:"Ethan Parker", text:"Excellent work! The website looks fantastic on both desktop and mobile devices. I appreciate the creativity, professionalism, and effort put into every detail. Definitely worth the investment.", star:"★★★★★", day:"★★★★★"}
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
        <section id="testimonial" className="scroll-mt-28 py-1.5 md:py-3.5">
            <p className="text-base lg:text-xl text-center pt-5 tracking-wider dark:text-white">WHAT THEY SAY</p>
            <h2 className="text-3xl md:text-5xl xl:text-6xl font-bold text-center text-pink-400 m-4">Testimonial</h2>
            
            <div className="flex flex-col xl:flex-row  gap-y-8 xl:gap-x-10 mt-8 lg:mt-10">

                {/* Card kata */}
                <div className="text-center xl:text-left shrink-0">
                    <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none"
                        stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                        className="mx-auto xl:mx-0 mb-3 dark:text-white">
                    <path
                        d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                    <path
                        d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                    </svg>
                    <h3 className="text-xl lg:text-2xl dark:text-white">Read reviewers,</h3>
                    <p className="text-2xl lg:text-3xl text-pink-400 font-extrabold">Ride with confidence.</p>
                    <span className="w-40 h-2 mt-6 mx-auto xl:mx-0 rounded-xl block bg-gray-300"></span>
                </div>

                {/* Container testi */}
                <div className="flex items-center justify-between gap-2 sm:gap-4 w-full">

                    {/* Button prev */}
                    <button onClick={prev}
                        className="p-3 rounded-full bg-white dark:bg-zinc-800 text-pink-400 hover:bg-pink-400 hover:text-white shadow-md dark:shadow-[0_0_15px_1px_rgba(236,72,153,0.35)] transition-all duration-300 cursor-pointer shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                        </svg>
                    </button>

                    {/* Card */}
                    <div className="grid grid-cols-1 md:grid-cols-2 justify-center items-center md:items-start gap-6">
                        {testiList.map((testi, index) => {
                            if (!tampil(index)) return null;

                            return (
                            <div key={testi.id} className="testi-card w-full max-w-80 p-3 font-sans">
                                <div className="relative bg-white flex-1 justify-between h-[300px] md:h-[220px] rounded-2xl p-5 shadow-sm mb-6
                                after:content-[''] after:absolute after:-bottom-4 after:left-5 
                                after:w-0 after:h-0 
                                after:border-l-0 
                                after:border-r-18 after:border-r-transparent 
                                after:border-t-18 after:border-t-white">
                                    <p className="text-sm leading-relaxed mb-4">{testi.text}</p>
                                    <div className="text-pink-400 text-lg tracking-widest">{testi.star}</div>
                                </div>

                                {/* Profile testi */}
                                <div className="flex items-center gap-3 pl-1 dark:text-white">
                                    <img src="https://i.pravatar.cc/100?img=12" alt="photo profile"
                                        className="w-14 h-14 mt-1 rounded-full object-cover shadow-lg shadow-pink-500/25" />
                                    <div className="flex flex-col">
                                        <span className="font-semibold text-sm">{testi.name}</span>
                                        <span className="text-xs">{testi.day}</span>
                                    </div>
                                </div>
                            </div>
                            )
                        })}

                    </div>

                    {/* Button next */}
                    <button onClick={next}
                        className="p-3 rounded-full bg-white dark:bg-zinc-800 text-pink-400 hover:bg-pink-400 hover:text-white shadow-md dark:shadow-[0_0_15px_1px_rgba(236,72,153,0.35)] transition-all duration-300 cursor-pointer shrink-0">
                        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24"
                            stroke="currentColor" strokeWidth="2.5">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>
        </section>  
    )
}