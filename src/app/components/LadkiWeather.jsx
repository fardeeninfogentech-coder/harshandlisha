"use client";


const requestNames = ["Sewani Family", "9982096189"];



export default function LadkiWeather() {
  return (
    <section
      id="weather"
      className="w-full scroll-mt-6 px-0 md:px-10 flex flex-col items-center gap-16"
    >
    

      {/* Special request card */}
       <div
        className="w-full max-w-xl rounded-3xl bg-gradient-to-br from-[#8c1212] to-[#5c0505]
        border border-[#a8641a]/60 px-6 py-10 text-center shadow-[0_20px_50px_rgba(0,0,0,0.25)]"
      >
        <p className="text-[22px] font-bold tracking-[0.3em] uppercase text-[#d4a63c]">
         RSVP
        </p>

        <div className="mt-4 space-y-1">
          {requestNames.map((name) => (
            <p
              key={name}
              className="text-[18px] md:text-2xl text-[#f6e6dc] font-serif"
            >
              {name}
            </p>
          ))}
        </div>

 
      </div>
    </section>
  );
}













