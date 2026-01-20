"use client";
import { motion } from "framer-motion";

export default function Planos() {
    const planos = [
        {
            name: "Plano Básico",
            price: "R$ 79",
            color: "bg-pink-100",
            text: "text-[#9D174D]",
            btn: "bg-pink-500 hover:bg-pink-600",
            items: [
                "Aulas introdutórias",
                "Material básico",
                "Acesso inicial",
            ],
        },
        {
            name: "Plano Intermediário",
            price: "R$ 119",
            color: "bg-[#FFF5E1]",
            text: "text-[#9D174D]",
            btn: "bg-pink-600 hover:bg-pink-700",
            items: [
                "Aulas de aprofundamento",
                "Exercícios práticos",
                "Comunidade",
            ],
        },
        {
            name: "Plano Premium",
            price: "R$ 149",
            color: "bg-[#121212]",
            text: "text-white",
            btn: "bg-pink-700 hover:bg-pink-800",
            items: [
                "Acesso completo",
                "Workshops ao vivo",
                "Suporte pessoal",
            ],
        },
    ];

    return (
        <section
            id="Planos"
            className="py-32 px-6 bg-white"
        >
            <div className="max-w-7xl mx-auto text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-4xl font-bold text-[#1F1F1F]"
                >
                    Planos para suas conquistas
                </motion.h2>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
                    {planos.map((plano, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.5,
                                delay: i * 0.15,
                            }}
                            viewport={{
                                once: false,
                                amount: 0.3,
                            }}
                            className={`rounded-3xl p-8 shadow-lg ${plano.color}`}
                        >
                            <h3
                                className={`text-xl font-semibold ${plano.text}`}
                            >
                                {plano.name}
                            </h3>

                            <p
                                className={`mt-4 text-3xl font-bold ${plano.text}`}
                            >
                                {plano.price}
                                <span className="text-sm text-gray-400">
                                    {" "}
                                    /mês
                                </span>
                            </p>

                            <ul
                                className={`mt-6 space-y-2 text-left ${plano.text}`}
                            >
                                {plano.items.map(
                                    (item, idx) => (
                                        <li
                                            key={idx}
                                            className="flex items-center gap-2"
                                        >
                                            <span className="text-pink-500">
                                                ✔
                                            </span>
                                            {item}
                                        </li>
                                    )
                                )}
                            </ul>

                            <button
                                className={`mt-8 w-full py-3 cursor-pointer rounded-full text-white font-semibold transition ${plano.btn}`}
                            >
                                Comprar agora
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
