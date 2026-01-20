"use client";

import { useEffect, useState } from "react";
import { Squash as Hamburger } from "hamburger-react";

export default function Header() {
    const [open, setOpen] = useState(false);

    useEffect(() => {
        if (open) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [open]);

    return (
        <>
            <header className="fixed top-0 left-0 w-full z-40  bg-pink-800/20 backdrop-blur border-b border-[#ff9fcf]">
                <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
                    <span className="text-black text-xl font-bold">
                        Comunicar com confiança
                    </span>

                    <nav className="hidden md:flex gap-8 text-black font-semibold">
                        <a
                            href="#Dores"
                            className="hover:bg-[#F8F5F2]/40 py-3 px-4 rounded-2xl duration-200 transition"
                        >
                            Dores
                        </a>
                        <a
                            href="#Soluções"
                            className="hover:bg-[#F8F5F2]/40 py-3 px-4 rounded-2xl duration-200 transition"
                        >
                            Soluções
                        </a>

                        <a
                            href="https://wa.me/5534999738800"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:bg-[#F8F5F2]/40 py-3 px-4 rounded-2xl duration-200 transition"
                        >
                            Contato
                        </a>

                        <a
                            href="#Planos"
                            className="hover:bg-[#F8F5F2]/40 py-3 px-4 rounded-2xl duration-200 transition"
                        >
                            Planos
                        </a>
                    </nav>

                    <div className="md:hidden text-black">
                        <Hamburger
                            toggled={open}
                            toggle={setOpen}
                            size={24}
                        />
                    </div>
                </div>
            </header>

            {open && (
                <div
                    className="
            fixed inset-0 z-50 bg-black/95
            flex flex-col
            px-8
            pt-[env(safe-area-inset-top)]
          "
                >
                    <div className="h-24" />

                    <nav className="flex flex-col gap-8 text-white text-2xl">
                        <a
                            href="#Dores"
                            onClick={() => setOpen(false)}
                            className="hover:bg-pink-800/40 py-3 px-4 rounded-2xl duration-200 transition"
                        >
                            Dores
                        </a>

                        <a
                            href="#Soluções"
                            onClick={() => setOpen(false)}
                            className="hover:bg-pink-800/40 py-3 px-4 rounded-2xl duration-200 transition"
                        >
                            Soluções
                        </a>

                        <a
                            href="https://wa.me/5534999738800"
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setOpen(false)}
                            className="hover:bg-pink-800/40 py-3 px-4 rounded-2xl duration-200 transition"
                        >
                            Contato
                        </a>

                        <a
                            href="#Planos"
                            onClick={() => setOpen(false)}
                            className="hover:bg-pink-800/40 py-3 px-4 rounded-2xl duration-200 transition"
                        >
                            Planos
                        </a>
                    </nav>
                </div>
            )}
        </>
    );
}
