import Hero from "@/components/Hero";


export default function Home() {
  return (
    <main className="px-6 md:px-28 overflow-hidden max-w-screen">
      <Hero/>
      <section className="min-h-screen flex flex-col items-center">
        <h2 className="text-larg">about me</h2>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Amet, corporis unde? Provident et vel ea molestias iste similique id? Sapiente aut quia tempore accusantium harum quas. Suscipit quasi perferendis minus.</p>
      </section>
    </main>
  );
}
