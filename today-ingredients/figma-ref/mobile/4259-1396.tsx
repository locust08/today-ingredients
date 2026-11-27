const imgMobileBannerAboutUs = "/images/mobile/about-us-banner-bg.png";
const imgRectangle28 = "/images/mobile/banner-bottom-wave.svg";

export default function MobileBannerAboutUs() {
  return (
    <div className="relative size-full" data-node-id="4259:1396" data-name="Mobile Banner - About Us">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 overflow-hidden">
          <img alt="" className="absolute h-full left-[-87.82%] max-w-none top-0 w-[187.77%]" src={imgMobileBannerAboutUs} />
        </div>
        <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(180deg, rgba(0, 0, 0, 0) 39.987%, rgba(0, 0, 0, 0.017) 40.783%, rgba(0, 0, 0, 0.035) 41.496%, rgba(0, 0, 0, 0.056) 42.156%, rgba(0, 0, 0, 0.081) 42.794%, rgba(0, 0, 0, 0.11) 43.439%, rgba(0, 0, 0, 0.143) 44.122%, rgba(0, 0, 0, 0.183) 44.872%, rgba(0, 0, 0, 0.229) 45.721%, rgba(0, 0, 0, 0.282) 46.697%, rgba(0, 0, 0, 0.344) 47.832%, rgba(0, 0, 0, 0.414) 49.155%, rgba(0, 0, 0, 0.494) 50.696%, rgba(0, 0, 0, 0.585) 52.486%, rgba(0, 0, 0, 0.686) 54.554%, rgba(0, 0, 0, 0.8) 71.689%)" }} />
      </div>
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[30px] items-start left-1/2 top-[400px] w-[560px]" data-node-id="4259:1397">
        <div className="content-stretch flex flex-col gap-[15px] items-start relative shrink-0 w-full" data-node-id="4259:1398">
          <p className="[word-break:break-word] capitalize font-['Big_Shoulders_Display:Black'] font-black leading-[0] min-w-full relative shrink-0 text-[#fae18f] text-[0px] tracking-[-0.5px] w-[min-content]" data-node-id="4259:1400">
            <span className="leading-[1.12] text-[32px]">{`Explore Our Breadcrumbs `}</span>
            <span className="leading-[1.12] text-[32px]">Range</span>
          </p>
        </div>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[#f5f5f5] text-[length:var(--font-size\/body-large,18px)] w-full" data-node-id="4259:1401">
          We produce a complete range of breadcrumbs for Horeca, OEM manufacturers, food processors and distributors. Each style is crafted for consistent coating performance, stable colour, reliable texture and smooth production handling. Whether you need UK style crumbs for frozen processing lines or long Japanese panko for crisp frying results, we offer solutions that fit different menus and manufacturing needs
        </p>
      </div>
      <div className="absolute bottom-0 h-[31px] left-0 w-[600px]" data-node-id="4259:1402">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle28} />
      </div>
    </div>
  );
}

/*
These styles are contained in the design: Colors/Neutral/Title - Light: #FAE18F, Colors/Neutral/Body - Light: #F5F5F5, Typography/Body/Body Large: Font(family: "Inter", style: Regular, size: font-size/body-large, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Foundation /Orange/Light: #FEF6E6, noise light bg: Effect(type: NOISE, radius: 4).
*/
