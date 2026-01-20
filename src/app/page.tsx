import Footer from "./components/footer";
import Header from "./components/header";
import Hero from "./components/hero";
import Dores from "./components/pain";
import Plans from "./components/plans";
import Soluções from "./components/soluctions";

export default function Home() {
    return (
        <>
            <main className="w-full min-h-screen overflow-x-hidden bg-[#181818]">
                <Header />
                <Hero />
                <Dores />
                <Soluções />
                <Plans />
                <Footer />
            </main>
        </>
    );
}
