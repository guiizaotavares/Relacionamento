"use client";
import { motion } from "framer-motion";

export default function Soluções() {
    const solucoes = [
        {
            title: "Conversa com direção",
            desc: "Você aprende a conduzir o papo sem parecer forçado.",
        },
        {
            title: "Clareza emocional",
            desc: "Entenda o que sente e saiba demonstrar com naturalidade.",
        },
        {
            title: "Interesse visível",
            desc: "A pessoa percebe sua intenção sem você precisar se explicar.",
        },
    ];

    return (
        <section
            id="Soluções"
            className="relative min-h-screen bg-[url('/assets/amor.png')] bg-cover bg-center flex items-center"
        >
            <div className="absolute inset-0 bg-[#FDE2EA]/60"></div>

            <div className="relative z-10 mx-auto max-w-7xl w-full px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: false, amount: 0.3 }}
                >
                    <h2 className="text-3xl md:text-4xl  font-bold text-[#1F1F1F]">
                        Como você vai evoluir nisso
                    </h2>
                    <p className="mt-4 text-[#5A5A5A] font-medium max-w-md">
                        Técnicas práticas para conversar com
                        segurança, interesse e naturalidade.
                    </p>
                </motion.div>

                <div className="space-y-6">
                    {solucoes.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: 60 }}
                            whileInView={{
                                opacity: 1,
                                x: 0,
                            }}
                            transition={{
                                duration: 0.5,
                                delay: i * 0.15,
                            }}
                            viewport={{
                                once: false,
                                amount: 0.3,
                            }}
                            className="bg-white/90 backdrop-blur rounded-2xl border border-[#F3A7BE]  p-6 shadow-md hover:shadow-lg transition"
                        >
                            <h3 className="text-lg font-semibold text-[#B91C4B]">
                                {item.title}
                            </h3>
                            <p className="mt-2 text-[#6B6B6B]">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
