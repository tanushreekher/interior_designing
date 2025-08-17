import { motion } from "framer-motion";
import Link from 'next/link';

export default function Workareas() {
    const workAreas = [
        {
            title: "The Kitchen",
            category: "Kitchen",
            description: "A perfect blend of functionality and style — from modular cabinets to elegant countertops, we design kitchens that inspire culinary creativity.",
            views: "1.2K",
            comments: "6",
            image: "kitchen.jpg",
            link: "/kitchen-gallery",
        },
        {
            title: "The Bedroom",
            category: "Bedroom",
            description: "Transform your personal space into a tranquil retreat with cozy textures, ambient lighting, and modern aesthetics that reflect your taste.",
            views: "980",
            comments: "5",
            image: "bedroom.jpg",
            link: "/bedroom-gallery",
        },
        {
            title: "The Bathroom",
            category: "Bathroom",
            description: "Elevate your daily routine with spa-inspired bathrooms featuring sleek fittings, ambient lighting, and seamless storage solutions.",
            views: "710",
            comments: "4",
            image: "bathroom.avif",
            link: "/bathroom-gallery",
        },
        {
            title: "The Living Room",
            category: "Living Room",
            description: "Craft a warm and welcoming ambiance with elegant layouts, plush furnishings, and décor that adds character to your central living space.",
            views: "1.1K",
            comments: "9",
            image: "living.jpg",
            link: "/livingroom-gallery",
        },
        {
            title: "The Balcony",
            category: "Balcony",
            description: "Turn compact outdoor spaces into green sanctuaries with smart seating, vertical gardens, and mood lighting perfect for unwinding.",
            views: "800",
            comments: "6",
            image: "balcony.jpg",
            link: "/balcony-gallery",
        },
        {
            title: "The Entrance",
            category: "Entrance",
            description: "Create a striking first impression with stylish entryways, statement doors, and tasteful lighting that set the tone for your home.",
            views: "870",
            comments: "5",
            image: "entrance.jpg",
            link: "/entrance-gallery",
        },
        {
            title: "Office Spaces",
            category: "Office",
            description: "Designing workspaces that boost productivity and comfort — from ergonomic setups to modern aesthetics that inspire focus and collaboration.",
            views: "950",
            comments: "6",
            image: "office.jpg",
            link: "/office-gallery",
        }
    ];

    return (
        <section className="relative text-gray-600 body-font overflow-hidden" id="workareas">
            <div className="relative z-10 container px-5 py-24 mx-auto">
                {/* Animated heading */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <div className="relative w-full flex items-center justify-center">
                        <div className="absolute w-full h-[2px] bg-gradient-to-r from-transparent via-gray-500 to-transparent top-1/2 transform -translate-y-1/2" />
                        <h1
                            className="relative px-6 py-2 text-3xl sm:text-4xl font-medium text-black tracking-wide z-10 rounded-full shadow-md"
                            style={{
                                background: "rgba(255, 255, 255, 0.5)",
                                backdropFilter: "blur(4px)",
                                WebkitBackdropFilter: "blur(4px)",
                            }}
                        >
                            Categories
                        </h1>
                    </div>
                </motion.div>

                {/* Cards grid */}
                <div className="flex flex-wrap -m-4">
                    {workAreas.map((item, index) => (
                        <motion.div
                            key={index}
                            className="p-4 md:w-1/3 w-full"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
                            whileHover={{ scale: 1.07 }}
                        >
                            <div className="h-full bg-white/80 border-2 border-gray-200 rounded-lg overflow-hidden shadow-md transition-shadow hover:shadow-xxl">
                                <img
                                    className="lg:h-48 md:h-36 w-full object-cover"
                                    src={item.image}
                                    alt={item.title}
                                />
                                <div className="p-6">
                                    <h2 className="text-xs font-medium text-gray-400 mb-1 tracking-widest">
                                        {item.category}
                                    </h2>
                                    <h1 className="text-lg font-medium text-gray-900 mb-3">
                                        {item.title}
                                    </h1>
                                    <p className="leading-relaxed mb-3">{item.description}</p>
                                    <div className="flex items-center flex-wrap text-sm text-gray-400">
                                        <Link href={item.link}>
                                            <span className="text-indigo-500 inline-flex items-center mr-4 cursor-pointer">
                                                View More
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
