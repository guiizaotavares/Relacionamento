"use client";
import { motion } from "framer-motion";

export default function Dores() {
    const dores = [
        {
            number: "01",
            title: "Medo de puxar assunto",
            description:
                "Você pensa no que dizer, mas trava antes mesmo de começar.",
        },
        {
            number: "02",
            title: "Travar na conversa",
            description:
                "A conversa começa, mas morre rápido e você não sabe por quê.",
        },
        {
            number: "03",
            title: "Não saber demonstrar interesse",
            description:
                "Você gosta da pessoa, mas não consegue mostrar isso com clareza.",
        },
    ];

    return (
        <section
            id="Dores"
            className="bg-white py-32 px-6 flex items-center"
        >
            <div className="mx-auto max-w-7xl w-full">
                <motion.div
                    initial={{ opacity: 0, x: -40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: false, amount: 0.3 }}
                >
                    <h2 className="text-3xl font-bold text-[#1F1F1F]">
                        Você passa por isso?
                    </h2>
                    <p className="mt-4 text-[#6B6B6B]">
                        A maioria das pessoas quer se
                        conectar, mas trava na hora de
                        falar.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 mt-10 md:grid-cols-3 gap-6">
                    {dores.map((item, i) => (
                        <motion.div
                            key={item.number}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.5,
                                delay: i * 0.12,
                            }}
                            viewport={{
                                once: false,
                                amount: 0.3,
                            }}
                            className="
                                        relative
                                        rounded-2xl
                                        p-8
                                        bg-[#FDE2EA]
                                        border
                                        border-[#F3A7BE]
                                        shadow-sm
                                        hover:shadow-md
                                        transition
                                        duration-300
                                        hover:-translate-y-1
                                    "
                        >
                            <h3 className="text-xl font-semibold text-[#B91C4B]">
                                {item.title}
                            </h3>
                            <p className="mt-4 text-[#6B6B6B] leading-relaxed">
                                {item.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
