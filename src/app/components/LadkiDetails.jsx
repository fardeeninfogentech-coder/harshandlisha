"use client";
import { useState } from "react";
import ScratchText from "../components/ScratchText";
import MarriageCountdown from "../components/MarriageCountdown";
import LadkiEvents from "../components/LadkiEvents";
// import Wardrobe from "../components/Wardrobe";
import PhotoGallery from "../components/PhotoGallery";
import Venue from "../components/Venues";
import LadkiWeather from "../components/LadkiWeather";

export default function LadkiDetails() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="mx-auto w-full max-w-4xl text-center md:p-2">
      <p className="text-[17px] md:text-2xl text-[#B35800] font-cormorant-garamond">
        We cordially invite you to the wedding ceremony of
      </p>

      <div className="mt-8 text-center">
        <h2 className="text-[#B35800] great-vibes-regular text-center mt-14 md:text-4xl text-[38px] lg:text-[60px] leading-tight font-bold">
          Lisha
        </h2>

         <p className="text-[#B35800] font-cormorant-garamond lg:text-[30px] md:text-2xl text-[16px]">
          (GrandDaughter of Late Smt. Ganga Devi & Late Shri Nihal Chand Sewani)
        </p>
        <p className="text-[#B35800] font-cormorant-garamond lg:text-[30px] md:text-2xl mt-2 text-[16px]">
          (GrandDaughter of Late Smt. Kamla Devi & Late Shri Choithram Ramnani)
        </p>
        <p className="text-[#B35800] font-cormorant-garamond lg:text-[30px] md:text-2xl mt-2 text-[16px]">
          (D/o Late Mr. Chandra Kumar Nihal Chand Sewani (Khiyani) & Mrs. Hema C. Sewani)
        </p>


        <h2 className="text-[#B35800] great-vibes-regular text-center text-[38px] sm:text-7xl lg:text-[60px] leading-tight font-bold">
          <span className="text-[#B35800] font-cormorant-garamond text-center md:text-3xl text-[22px] lg:text-[36px] leading-tight font-medium">
            With
          </span>
          <br />
          Harsh
        </h2>

       <p className="text-[#B35800] font-cormorant-garamond lg:text-[30px] md:text-2xl text-[16px]">
          (GrandSon of Smt. Bhori Devi & Shri Radha Mohan Mamodiya)
        </p>
        <p className="text-[#B35800] font-cormorant-garamond lg:text-[30px] md:text-2xl mt-2 text-[16px]">
          (S/o Mrs. Anuradha Khandelwal & Mr. Shyamlal Khandelwal)
        </p>

        <ScratchText onReveal={() => setRevealed(true)} />

        {revealed && (
          <div className="countdown-fade-in">
            <MarriageCountdown />
          </div>
        )}

        <LadkiEvents />
        {/* <Wardrobe /> */}
        <PhotoGallery />
        <LadkiWeather />
        <Venue />
      </div>
    </div>
  );
}
