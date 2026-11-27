const imgFooterCta = "/images/shared/footer-cta-bg.png";
const imgRectangle34 = "/images/shared/wave-footer-cta-top.svg";

export default function FooterCta() {
  return (
    <div className="relative size-full" data-node-id="4164:1967" data-name="footer-cta">
      <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFooterCta} />
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[40px] items-center left-1/2 top-[153px] w-[800px]" data-node-id="4164:1968" data-name="Frame">
        <div className="content-stretch flex flex-col gap-[16px] items-center relative shrink-0 w-full" data-node-id="4164:1969" data-name="Frame">
          <div className="bg-[#fdf2d9] content-stretch flex items-start px-[12px] py-[6px] relative rounded-[4px] shrink-0" data-node-id="4164:1970" data-name="Badge">
            <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.3] relative shrink-0 text-[#00620f] text-[length:var(--font-size\/h6,18px)] text-center tracking-[0.15px] whitespace-nowrap" data-node-id="4164:1971">
              Explore Our Range
            </p>
          </div>
          <div className="[word-break:break-word] capitalize font-['Big_Shoulders_Display:Black'] font-black leading-[0] min-w-full relative shrink-0 text-[64px] text-center text-white tracking-[-0.5px] w-[min-content]" data-node-id="4164:1972">
            <p className="leading-[1.12] mb-0">Find the Right Breadcrumb</p>
            <p className="leading-[1.12]">for Your Product</p>
          </div>
        </div>
        <a className="[word-break:break-word] bg-[var(--action\/hover,#00580e)] content-stretch cursor-pointer drop-shadow-[4px_4px_0px_#f28e01] flex font-['Inter:Medium'] font-medium gap-[15px] items-center justify-center leading-[1.6] not-italic px-[20px] py-[10px] relative rounded-[60px] shrink-0 text-[length:var(--font-size\/button,16px)] text-left text-white tracking-[var(--letter-spacing\/button,1.5px)] uppercase whitespace-nowrap" data-node-id="4164:1974" data-name="Button">
          <p className="relative shrink-0" data-node-id="I4164:1974;104:65">
            View Our Products
          </p>
          <p className="relative shrink-0" data-node-id="I4164:1974;86:323">
            →
          </p>
        </a>
      </div>
      <div className="absolute h-[100px] left-0 top-0 w-[1920px]" data-node-id="4164:1980">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle34} />
      </div>
    </div>
  );
}

/*
These styles are contained in the design: Typography/Heading/H6: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h6, weight: 700, lineHeight: 1.2999999523162842, letterSpacing: 0.15000000596046448), Foundation /Orange/Light :hover: #FDF2D9, Typography/Heading/H2: Font(family: "Big Shoulders Display", style: Black, size: 64, weight: 900, lineHeight: 1.1200000047683716, letterSpacing: -0.5), Colors/Neutral/White: #FFFFFF, Typography/Button/Button: Font(family: "Inter", style: Medium, size: font-size/button, weight: 500, lineHeight: 1.600000023841858, letterSpacing: letter-spacing/button), Colors/Primary/Yellow: #F2A901.
*/
