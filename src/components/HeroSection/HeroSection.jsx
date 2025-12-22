// import "./HeroSection.css";

export default function HeroSection({
  brand,
  title,
  subtitle,
  image,
  scrollToId,
}) {
  return (
    <section className="w-full bg-gradient-to-br from-[#f4f6ef] to-[#eef1e7] py-[80px]">
      <div className="mx-auto flex max-w-[1200px] items-center justify-around gap-[5rem] px-6 max-[900px]:flex-col max-[900px]:text-center">
        <div className="max-w-[520px]">
          <span className="text-[14px] font-semibold tracking-[1.5px] text-[#6b7280]">
            {brand}
          </span>

          <h1 className="my-4 text-[56px] font-extrabold leading-tight text-[#111827] max-[900px]:text-[42px]">
            {title}
          </h1>

          <p className="mb-8 text-[18px] text-[#6b7280]">{subtitle}</p>

          <div className="flex flex-col gap-[14px] max-[900px]:items-center">
            <a
              href={`#${scrollToId}`}
              className="inline-flex w-fit items-center gap-2 rounded-[999px] bg-[#7c8b5f] px-[28px] py-[14px] text-base font-semibold text-white no-underline transition-all duration-300 ease-in-out hover:-translate-y-0.5 hover:bg-[#6b7a52] no-underline visited:text-white visited:no-underline"
            >
              Latest Collection →
            </a>

            <a
              href={`#${scrollToId}`}
              className="text-[15px] font-medium text-[#374151] no-underline hover:underline"
            >
              View all CPUs
            </a>
          </div>
        </div>

        <div className="flex flex-1 justify-end max-[900px]:justify-center">
          <div className="flex h-[420px] w-[420px] items-center justify-center overflow-hidden rounded-[32px] bg-[#e6e9de] shadow-[0_20px_40px_rgba(0,0,0,0.12)]">
            <img
              src={image}
              alt={title}
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
