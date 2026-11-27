const imgRectangle = "/images/home/about-photo-1.png";
const imgRectangle1 = "/images/home/about-photo-2.png";

export default function AboutUs() {
  return (
    <div className="contents relative size-full" data-node-id="4035:1795" data-name="about us">
      <div className="absolute bg-[#fef6e6] h-[799px] left-0 top-[950px] w-[1920px]" data-node-id="4035:1786" data-annotations="for all text and titles make them appear slide in one by one;make these images slide in" />
      <div className="absolute contents left-[332.95px] top-[1350px]" data-node-id="4260:2825">
        <div className="absolute flex h-[374.581px] items-center justify-center left-[332.95px] top-[1350px] w-[514.321px]" data-node-id="4007:490">
          <div className="-rotate-2 flex-none">
            <div className="h-[357.273px] relative rounded-[8px] w-[502.158px]" data-name="Rectangle">
              <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[8px]">
                <img alt="" className="absolute h-[123.01%] left-[-31.19%] max-w-none top-[-21.24%] w-[131.21%]" src={imgRectangle} />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute flex h-[297.787px] items-center justify-center left-[calc(16.67%+242px)] top-[1536px] w-[409.668px]" data-node-id="4111:1674">
          <div className="flex-none rotate-2">
            <div className="h-[284px] relative rounded-[8px] shadow-[0px_5px_30px_0px_rgba(0,0,0,0.25)] w-[400px]" data-name="Rectangle">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[8px] size-full" src={imgRectangle1} />
            </div>
          </div>
        </div>
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[339px] top-[1030px] w-[1055px]" data-node-id="4007:492" data-name="Section Header">
        <div className="bg-[#f2a901] content-stretch flex items-start px-[12px] py-[6px] relative rounded-[4px] shrink-0" data-node-id="4111:1678" data-name="badge">
          <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h5,22px)] whitespace-nowrap" data-node-id="I4111:1678;4105:2121">
            Our Heritage
          </p>
        </div>
        <p className="[word-break:break-word] capitalize font-['Big_Shoulders_Display:Black'] font-black leading-[1.12] min-w-full relative shrink-0 text-[#032b06] text-[64px] tracking-[-0.5px] w-[min-content]" data-node-id="4007:495">
          Industrial, foodservice, OEM and Japanese-style panko breadcrumbs made for consistent coating, crunch and colour.
        </p>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[30px] items-start leading-[1.6] left-[calc(50%+59px)] not-italic top-[1347px] w-[560px]" data-node-id="4035:1790">
        <p className="font-['Inter:Regular'] font-normal min-w-full relative shrink-0 text-[#032b06] text-[length:var(--font-size\/body,16px)] w-[min-content]" data-node-id="4007:496">
          Today Ingredients is Malaysia’s first breadcrumbs manufacturer, producing Halal certified UK style crumbs, harder crumbs, medium crumbs and Japanese panko for the food industry. We support Horeca operators, OEM food manufacturers, processors, importers and distributors who need reliable, consistent coating performance. Our products are designed to meet the demands of both large production lines and fast-moving kitchens. With more than forty years of experience, we continue to supply quality you can trust.
        </p>
        <a className="bg-[var(--brand\/primary,#00620f)] content-stretch cursor-pointer drop-shadow-[4px_4px_0px_#f2a901] flex font-['Inter:Medium'] font-medium gap-[15px] items-center justify-center px-[20px] py-[10px] relative rounded-[60px] shrink-0 text-[color:var(--text\/inverse,white)] text-[length:var(--font-size\/button,16px)] text-left tracking-[var(--letter-spacing\/button,1.5px)] uppercase whitespace-nowrap" data-node-id="4035:1787" data-name="Button/Primary/Default">
          <p className="relative shrink-0" data-node-id="I4035:1787;41:290">
            Learn About Us
          </p>
          <p className="relative shrink-0" data-node-id="I4035:1787;86:322">
            →
          </p>
        </a>
      </div>
    </div>
  );
}

/*
These styles are contained in the design: Foundation /Orange/Light: #FEF6E6, noise light bg: Effect(type: NOISE, radius: 4), Box Shadow: Effect(type: DROP_SHADOW, color: #00000040, offset: (0, 5), radius: 30, spread: 0), Colors/Neutral/Title: #032B06, Typography/Heading/H5: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h5, weight: 700, lineHeight: 1.25, letterSpacing: 0), Foundation /Orange/Normal: #F2A901, Typography/Heading/H2: Font(family: "Big Shoulders Display", style: Black, size: 64, weight: 900, lineHeight: 1.1200000047683716, letterSpacing: -0.5), Typography/Body/Body: Font(family: "Inter", style: Regular, size: font-size/body, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Typography/Button/Button: Font(family: "Inter", style: Medium, size: font-size/button, weight: 500, lineHeight: 1.600000023841858, letterSpacing: letter-spacing/button).
*/
