const imgArchiveHero = "/images/products/archive-hero-bg.png";
const imgRectangle28 = "/images/products/archive-hero-bottom-wave.svg";

export default function ArchiveHero() {
  return (
    <div className="relative size-full" data-node-id="4015:1302" data-name="Archive Hero">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgArchiveHero} />
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(90deg, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0.796) 36.628%, rgba(0, 0, 0, 0.783) 39.651%, rgba(0, 0, 0, 0.761) 43.189%, rgba(0, 0, 0, 0.732) 46.629%, rgba(0, 0, 0, 0.696) 50.409%, rgba(0, 0, 0, 0.652) 52.347%, rgba(0, 0, 0, 0.602) 54.625%, rgba(0, 0, 0, 0.545) 56.999%, rgba(0, 0, 0, 0.482) 58.938%, rgba(0, 0, 0, 0.414) 61.7%, rgba(0, 0, 0, 0.34) 63.59%, rgba(0, 0, 0, 0.261) 65.383%, rgba(0, 0, 0, 0.178) 67.321%, rgba(0, 0, 0, 0.091) 68.727%, rgba(0, 0, 0, 0) 70.132%)" }} />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[30px] items-start left-[160px] top-[253px] w-[800px]" data-node-id="4081:1671">
        <div className="content-stretch flex flex-col gap-[15px] items-start relative shrink-0 w-full" data-node-id="4081:1672">
          <p className="[word-break:break-word] capitalize font-['Big_Shoulders_Display:Black'] font-black leading-[1.12] min-w-full relative shrink-0 text-[64px] text-white tracking-[-0.5px] w-[min-content]" data-node-id="4015:1304">
            Explore Our Breadcrumbs Range
          </p>
        </div>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[#f5f5f5] text-[length:var(--font-size\/body-large,18px)] w-full" data-node-id="4015:1305">
          We produce a complete range of breadcrumbs for Horeca, OEM manufacturers, food processors and distributors. Each style is crafted for consistent coating performance, stable colour, reliable texture and smooth production handling. Whether you need UK style crumbs for frozen processing lines or long Japanese panko for crisp frying results, we offer solutions that fit different menus and manufacturing needs
        </p>
      </div>
      <div className="absolute bottom-0 h-[100px] left-0 w-[1920px]" data-node-id="4081:1666">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle28} />
      </div>
    </div>
  );
}

/*
These styles are contained in the design: Colors/Neutral/White: #FFFFFF, Typography/Heading/H2: Font(family: "Big Shoulders Display", style: Black, size: 64, weight: 900, lineHeight: 1.1200000047683716, letterSpacing: -0.5), Colors/Neutral/Body - Light: #F5F5F5, Typography/Body/Body Large: Font(family: "Inter", style: Regular, size: font-size/body-large, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Foundation /Orange/Light: #FEF6E6, noise light bg: Effect(type: NOISE, radius: 4).
*/
