import Image from "next/image";

type TestimonialsProps = {
  widgetId: string;
};

export default function Testimonials({ widgetId }: TestimonialsProps) {
  return (
    <section className="bg-[#F7F5EF] px-6 py-20 md:py-28">
      <div className="container-x">
        <header className="mx-auto max-w-3xl text-center">
          <p className="mb-4 inline-flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#BA6827]">
            <Image
              src="/assets/images/banner/icon/06.svg"
              alt=""
              width={24}
              height={24}
            />
            Témoignages
          </p>
          <h2 className="text-3xl font-bold leading-tight text-[#173A33] md:text-5xl">
            Ce que disent nos clients
          </h2>
        </header>

        <div className="relative mt-12 min-h-24">
          <div
            className={`elfsight-app-${widgetId}`}
            data-elfsight-app-lazy
          />
        </div>
      </div>
    </section>
  );
}
