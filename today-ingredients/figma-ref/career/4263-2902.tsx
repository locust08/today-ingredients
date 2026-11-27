const imgHeroSectionCareer = "/images/career/hero-bg.png";
const imgRectangle28 = "/images/career/hero-bottom-wave.svg";

export default function HeroSectionCareer() {
  return (
    <div className="relative size-full" data-node-id="4263:2902" data-name="Hero_Section - Career">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgHeroSectionCareer} />
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.796) 36.628%, rgba(0, 0, 0, 0.783) 39.651%, rgba(0, 0, 0, 0.761) 43.189%, rgba(0, 0, 0, 0.732) 46.629%, rgba(0, 0, 0, 0.696) 50.409%, rgba(0, 0, 0, 0.652) 52.347%, rgba(0, 0, 0, 0.602) 54.625%, rgba(0, 0, 0, 0.545) 56.999%, rgba(0, 0, 0, 0.482) 58.938%, rgba(0, 0, 0, 0.414) 61.7%, rgba(0, 0, 0, 0.34) 63.59%, rgba(0, 0, 0, 0.261) 65.383%, rgba(0, 0, 0, 0.178) 67.321%, rgba(0, 0, 0, 0.091) 68.727%, rgba(0, 0, 0, 0) 70.132%)" }} />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[30px] items-start left-[160px] top-[331px] w-[800px]" data-node-id="4263:2903">
        <div className="content-stretch flex flex-col gap-[15px] items-start relative shrink-0 w-full" data-node-id="4263:2904">
          <p className="[word-break:break-word] capitalize font-['Big_Shoulders_Display:Black'] font-black leading-[1.12] min-w-full relative shrink-0 text-[64px] text-white tracking-[-0.5px] w-[min-content]" data-node-id="4263:2906">
            Career
          </p>
        </div>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[#f5f5f5] text-[length:var(--font-size\/body-large,18px)] w-full" data-node-id="4263:2907">
          Join a growing company with a strong foundation in Malaysia’s food industry. We welcome individuals who want to build their career in a stable, supportive and forward moving environment.
        </p>
      </div>
      <div className="absolute bottom-0 h-[100px] left-0 w-[1920px]" data-node-id="4263:2908">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle28} />
      </div>
    </div>
  );
}

/*
These styles are contained in the design: Colors/Neutral/White: #FFFFFF, Typography/Heading/H2: Font(family: "Big Shoulders Display", style: Black, size: 64, weight: 900, lineHeight: 1.1200000047683716, letterSpacing: -0.5), Colors/Neutral/Body - Light: #F5F5F5, Typography/Body/Body Large: Font(family: "Inter", style: Regular, size: font-size/body-large, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Foundation /Orange/Light: #FEF6E6, noise light bg: Effect(type: NOISE, radius: 4).
*/
