import Image from "next/image";

export function BenefitsSection() {
  return (
    <section className="mx-auto flex w-full max-w-300 flex-col items-center px-6 pt-16 text-center lg:pt-[183px]">
      <div className="flex flex-col items-center lg:mt-12">
        <h2 className="text-3xl leading-tight font-bold text-brand sm:text-4xl lg:text-5xl">
          Gratis. Seru. Mudah
        </h2>
        <p className="mt-4 max-w-118">
          Belajar dengan balingo itu seru! Dengan pelajaran singkat, kamu akan
          mendapat poin dan membuka level baru sambil belajar aksara Bali yang
          sesungguhnya.
        </p>
      </div>
      {/* Mobile reads text first; from lg the illustration leads, as in the reference design. */}
      <Image
        src="/assets/mascots/balingo-nala-happy.webp"
        alt="Nala melompat gembira di antara dua pohon"
        width={875}
        height={573}
        className="mt-8 w-full max-w-[875px] lg:order-first lg:mt-0"
      />
    </section>
  );
}
