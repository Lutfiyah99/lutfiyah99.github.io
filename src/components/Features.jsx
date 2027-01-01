import frontendpink from "../assets/frontendpink.jpg";
import networkpink from "../assets/networkpink.jpg";
import webdevpink from "../assets/webdevpink.jpg";
import frontendtrs from "../assets/frontendtrs.png";
import networktrs from "../assets/networktrs.png";
import webdevrs from "../assets/webdevtrs.png";

export default function Features() {
    const cardWhatIDo = [
    {
        id: 1,
        imgPink: frontendpink,
        imgTrans: frontendtrs,
        title: "Frontend Development",
        shortText: "React • Tailwind CSS • UI/UX", 
        paragraph: "Crafting stunning and interactive user interfaces. I optimize visual design and site responsiveness to deliver a seamless, modern experience for users across all devices."
    },
    {
        id: 2,
        imgPink: webdevpink,
        imgTrans: webdevrs,
        title: "Web Development",
        shortText: "Full-Stack • Responsive • Dynamic",
        paragraph: "Handling everything from the initial development process until your project is ready to go live. I ensure your web application is built on a robust, dynamic, and reliable foundation."
    },
    {
        id: 3,
        imgPink: networkpink,
        imgTrans: networktrs,
        title: "System Administrator",
        shortText: "Linux • MikroTik • Server Config",
        paragraph: "Managing and securing your network infrastructure comprehensively. From efficient topology design to stable server configurations, I ensure seamless and uninterrupted system operations."
    },
];

    return (
        <section id="features" className="scroll-mt-4">
            <div className="px-0 py-6 md:py-24 lg:py-28">
                <span className="hidden md:block text-base lg:text-xl dark:text-white tracking-wider">FEATURES</span>
                <h2 className="text-base md:text-5xl xl:text-6xl font-semibold md:font-bold md:text-pink-400 dark:text-white">What I Do</h2>

                    {/* Container card features */}
                    <div className="flex px-0 md:px-0 gap-2 md:gap-5 mt-2 md:mt-4">
                        {cardWhatIDo.map((card) => (
                            <div className="">
                                {/* card */}
                                <div
                                    className="flex flex-col overflow-hidden justify-between w-full h-full dark:shadow-[0_0_20px_3px_rgba(244,114,182,0.70)] group overflow-hidden hover:bg-linear-to-r hover:from-pink-400 hover:to-pink-200 transition-all duration-300 cursor-pointer rounded-2xl md:rounded-3xl bg-white py-3 px-2.5 md:pt-8 md:pb-10 md:px-7 md:px-8 lg:pt-10 shadow-[0_0_10px_rgba(0,0,0,0.1)]">

                                        {/* container area gambar dan paragraf */}
                                        <div>
                                            {/* area gambar */}
                                            <div
                                                className="overflow-hidden relative w-9  h-9 md:w-24 md:h-24 block md:rounded-2xl transition-all duration-300 group-hover:-translate-y-2">
                                                    <img src={card.imgPink} alt={card.title}
                                                        className="w-full h-full object-cover group-hover:opacity-0 transition-opacity duration-300"/>
                                                    <img src={card.imgTrans} alt={card.title}
                                                        className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"/>
                                            </div>
                                            {/* area paragraf */}
                                            <div className="transition-transform duration-300 group-hover:-translate-y-2">
                                                <h3
                                                    className="text-xs lg:text-2xl my-3 lg:mt-7 mb-2 font-semibold transition-colors group-hover:text-white">
                                                    {card.title}</h3>
                                                <p className="text-bawah-xs block md:hidden group-hover:text-white transition-colors">
                                                    {card.shortText}
                                                </p>
                                                <p className="text-xs md:text-sm hidden md:block group-hover:text-white transition-colors">
                                                    {card.paragraph}
                                                </p>
                                            </div>
                                        </div>

                                        {/* container panah */}
                                        <div
                                            className="flex hidden md:block items-center gap-2 text-white font-bold opacity-0 translate-y-4 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                                            <svg xmlns="http://www.w3.org/2000/svg"
                                                className="w-11 h-11 transition-transform duration-300 group-hover:translate-x-1"
                                                fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4"
                                                    d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                            </svg>
                                        </div>
                                </div>
                            </div>
                        ))}
                    </div>
            </div>
        </section>
    )
}