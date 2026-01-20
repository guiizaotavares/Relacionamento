"use client";
import { motion } from "framer-motion";
import { use } from "react";

export default function Hero() {
    return (
        <section
            id="Hero"
            className="min-h-screen bg-[url('/assets/casal.png')] py-32 px-6 flex items-center bg-cover bg-center"
        >
            <div className="mx-auto max-w-7xl w-full items-center gap-2 justify-between flex">
                <motion.div
                    className="max-w-2xl"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, amount: 0.3 }}
                    transition={{
                        duration: 0.8,
                        ease: "easeOut",
                    }}
                >
                    <motion.h1
                        className="text-[#1F1F1F] font-bold text-4xl sm:text-5xl text-center md:text-left leading-tight"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        viewport={{
                            once: false,
                            amount: 0.3,
                        }}
                        transition={{
                            delay: 0.2,
                            duration: 0.6,
                        }}
                    >
                        Entenda como se comunicar com quem
                        você deseja
                    </motion.h1>

                    <motion.p
                        className="mt-4 text-[#6B6B6B] max-w-xl text-center md:text-left text-lg font-medium"
                        initial={{ opacity: 0, y: 20 }}
                        viewport={{
                            once: false,
                            amount: 0.3,
                        }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            delay: 0.4,
                            duration: 0.6,
                        }}
                    >
                        Comunicação clara, confiança
                        emocional e conversas que realmente
                        evoluem.
                    </motion.p>

                    <motion.div
                        className="flex justify-center md:justify-start"
                        initial={{ opacity: 0, y: 20 }}
                        viewport={{
                            once: false,
                            amount: 0.3,
                        }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            delay: 0.6,
                            duration: 0.6,
                        }}
                    >
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            viewport={{
                                once: false,
                                amount: 0.3,
                            }}
                            className="text-black flex px-6 py-3 rounded-2xl shadow-md font-semibold gap-2 mt-6 cursor-pointer transition duration-300 items-center bg-pink-800/20 hover:bg-pink-800/40 backdrop-blur "
                        >
                            Acessar agora
                        </motion.button>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
