import Fleet from "./Fleet/Fleet";
import Hero from "./Hero/Hero";
import Testimonials from "./Testimonials/Testimonials";

const Home = () => {
    return (
        /* 1. min-h-screen: Ensures page is at least full height.
           2. w-full overflow-x-hidden: Prevents side-scrolling bugs from animations.
           3. bg-[#050505]: Ensures the background color matches your navbar/footer.
        */
        <div className="min-h-screen w-full overflow-x-hidden bg-[#050505] flex flex-col">
            <Hero />
            
            {/* Adding a spacing wrapper to ensure sections don't crash into each other */}
            <main className="flex-grow space-y-20 md:space-y-32 pb-20">
                <Fleet />
                <Testimonials />
            </main>
        </div>
    );
};

export default Home;