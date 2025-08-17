import React, { useState } from "react";
import { motion } from "framer-motion";

export default function ContactUs() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        message: ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:5001/api/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(formData)
            });

            const data = await res.json();
            if (data.success) {
                alert("Form submitted successfully!");
                setFormData({ name: "", email: "", mobile: "", message: "" });  // reset form
            } else {
                alert("Thanks, Our team will Contact you in 24 hours");
            }
        } catch (err) {
            console.error(err);
            alert("Server error. Try again later.");
        }
    };

    return (
        <>
            <section
                className="relative min-h-screen flex items-center justify-center bg-cover bg-center p-32"
                style={{ backgroundImage: "url('/bg1.jpg')" }}
            >
                <div className="absolute inset-0 bg-black/50"></div>

                <div className="relative container mx-auto px-6 md:px-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        {/* Left - Contact Information & Map */}
                        <motion.div
                            className="text-white space-y-6 bg-black/10 backdrop-blur-md p-10 rounded-xl shadow-xl"
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6 }}
                        >
                            <h2 className="text-4xl font-semibold">Get Free Quotation</h2>
                            <p className="text-lg">
                                Have a question or want to work with us? Reach out and let's talk.
                            </p>
                            <div className="space-y-4">
                                <p>📍 <strong>Address:</strong> 123 ABC, Pune, India</p>
                                <p>📞 <strong>Phone:</strong> +91 98765 43210</p>
                                <p>✉️ <strong>Email:</strong> companyemail@gmail.com</p>
                            </div>
                            <motion.div
                                className="w-full h-[300px] overflow-hidden rounded-lg shadow-lg mt-6"
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <iframe
                                    className="w-full h-full"
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3784.2980923933414!2d73.82649502542718!3d18.47015193261364!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2955ab3fa6d47%3A0x7979cb8c519234c!2sMahesh%20Galaxy%2C%20Meenakshipuram%2C%20Vadgaon%20Budruk%2C%20Pune%2C%20Maharashtra%20411041!5e0!3m2!1sen!2sin!4v1753031858430!5m2!1sen!2sin"
                                    width="600"
                                    height="450"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                />
                            </motion.div>
                        </motion.div>

                        {/* Right - Contact Form */}
                        <motion.div
                            className="p-8 bg-black/10 backdrop-blur-md rounded-lg shadow-xl"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                        >
                            <form id="contact-form" onSubmit={handleSubmit}>
                                <div className="space-y-6">
                                    <div>
                                        <label className="text-white font-medium">Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            className="w-full border-gray-300 bg-white/40 text-black rounded-md py-3 px-4 mt-2 focus:ring-2 focus:ring-white focus:outline-none placeholder-white"
                                            placeholder="Your Name"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="text-white font-medium">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            className="w-full border-gray-300 bg-white/40 text-black rounded-md py-3 px-4 mt-2 focus:ring-2 focus:ring-white focus:outline-none placeholder-white"
                                            placeholder="your@email.com"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="text-white font-medium">Mobile Number</label>
                                        <input
                                            type="tel"
                                            name="mobile"
                                            value={formData.mobile}
                                            onChange={(e) => {
                                                const val = e.target.value.replace(/\D/g, '').slice(0, 10);
                                                setFormData({ ...formData, mobile: val });
                                            }}
                                            className="w-full border-gray-300 bg-white/40 text-black rounded-md py-3 px-4 mt-2 focus:ring-2 focus:ring-white focus:outline-none placeholder-white"
                                            placeholder="Enter 10 digit mobile number"
                                            required
                                            pattern="[0-9]{10}"
                                            maxLength="10"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-white font-medium">Message</label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            rows="4"
                                            className="w-full border-gray-300 bg-white/40 text-black rounded-md py-3 px-4 mt-2 focus:ring-2 focus:ring-white focus:outline-none placeholder-white"
                                            placeholder="Your message here..."
                                            required
                                        ></textarea>
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-white text-black py-3 rounded-md text-lg font-medium hover:bg-gray-200 transition-all"
                                    >
                                        Submit
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    );
}
