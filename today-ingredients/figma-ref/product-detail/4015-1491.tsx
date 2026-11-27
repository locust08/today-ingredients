const imgMainProductMacroImage = "/images/product-detail/main-product-macro-base.png";
const imgMainProductMacroImage1 = "/images/product-detail/main-product-macro-overlay.png";
const imgRectangle = "/images/product-detail/thumb-1-base.png";
const imgRectangle1 = "/images/product-detail/thumb-1-overlay.png";
const imgRectangle2 = "/images/product-detail/thumb-2.png";
const imgRectangle3 = "/images/product-detail/thumb-3-pack.png";

export default function DetailShowcaseGrid() {
  return (
    <div className="bg-[#fef6e6] relative size-full" data-node-id="4015:1491" data-name="Detail Showcase Grid">
      <div className="absolute bg-[#fef6e6] h-[884px] left-0 top-0 w-[1920px]" data-node-id="4119:2067" />
      <div className="absolute content-stretch flex flex-col gap-[24px] h-[724px] items-center left-[340px] top-[80px] w-[580px]" data-node-id="4015:1492" data-name="Media Panel">
        <div className="h-[600px] relative rounded-[24px] shrink-0 w-full" data-node-id="4015:1493" data-name="Main Product Macro Image">
          <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[24px]">
            <img alt="" className="absolute max-w-none object-cover rounded-[24px] size-full" src={imgMainProductMacroImage} />
            <img alt="" className="absolute max-w-none object-cover rounded-[24px] size-full" src={imgMainProductMacroImage1} />
          </div>
        </div>
        <div className="content-stretch flex gap-[16px] items-start justify-center relative shrink-0 w-full" data-node-id="4015:1494" data-name="Thumbnails">
          <div className="h-[100px] relative rounded-[12px] shrink-0 w-[140px]" data-node-id="4015:1496" data-name="Rectangle">
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[12px]">
              <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgRectangle} />
              <img alt="" className="absolute max-w-none object-cover rounded-[12px] size-full" src={imgRectangle1} />
            </div>
          </div>
          <div className="h-[100px] relative rounded-[12px] shrink-0 w-[140px]" data-node-id="4015:1495" data-name="Rectangle">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle2} />
          </div>
          <div className="h-[100px] relative rounded-[12px] shrink-0 w-[140px]" data-node-id="4015:1497" data-name="Rectangle">
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[12px]">
              <div className="absolute bg-white inset-0 rounded-[12px]" />
              <img alt="" className="absolute max-w-none object-contain rounded-[12px] size-full" src={imgRectangle3} />
            </div>
          </div>
        </div>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[30px] items-start left-[1000px] top-[102px] w-[580px]" data-node-id="4015:1498" data-name="Content Panel">
        <p className="capitalize font-['Big_Shoulders_Display:Black'] font-black leading-[1.12] min-w-full relative shrink-0 text-[#111827] text-[64px] tracking-[-0.5px] w-[min-content]" data-node-id="4015:1503">
          Japanese Medium Breadcrumbs
        </p>
        <p className="font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.2] min-w-full relative shrink-0 text-[#da9801] text-[length:var(--font-size\/h4,28px)] tracking-[0.25px] w-[min-content]" data-node-id="4049:1626">
          Medium Japanese-style breadcrumbs for fast food, Western food and marine products.
        </p>
        <div className="font-['Inter:Regular'] font-normal leading-[0] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[length:var(--font-size\/body,16px)] w-[min-content] whitespace-pre-wrap" data-node-id="4015:1504">
          <p className="leading-[1.6] mb-0">{`Japanese medium breadcrumbs are designed for applications that need a lighter, more textured coating than standard industrial crumbs, but with a more controlled shape than long Japanese-style panko. They are slightly slim in shape and have a less hard texture. `}</p>
          <p className="leading-[1.6] mb-0 text-[16px]">​</p>
          <p className="leading-[1.6]">{`This makes them suitable for food manufacturers, restaurants, central kitchens and seafood processors that want a Japanese-inspired coating with practical production performance. `}</p>
        </div>
        <button className="bg-[#00620f] content-stretch cursor-pointer drop-shadow-[4px_4px_0px_#f28e01] flex gap-[15px] items-center justify-center not-italic px-[20px] py-[10px] relative rounded-[60px] shrink-0 text-left text-white uppercase whitespace-nowrap" data-node-id="4015:1525" data-annotations="Link button to contact form below" data-name="Button">
          <p className="font-['Inter:Medium'] font-medium leading-[1.6] relative shrink-0 text-[length:var(--font-size\/button,16px)] tracking-[var(--letter-spacing\/button,1.5px)]" data-node-id="I4015:1525;104:65">
            Contact Us
          </p>
          <p className="font-['Font_Awesome_6_Free:Solid'] leading-[1.3] relative shrink-0 text-[length:var(--font-size\/h6,18px)] tracking-[var(--letter-spacing\/h6,0.15px)]" data-node-id="I4015:1525;86:323">
            envelope
          </p>
        </button>
      </div>
      <a className="[word-break:break-word] absolute content-stretch cursor-pointer flex gap-[8px] items-center left-[340px] not-italic text-left top-[39px] uppercase whitespace-nowrap" data-node-id="4081:1659" data-name="Frame">
        <p className="font-['Font_Awesome_6_Free:Solid'] leading-[1.3] relative shrink-0 text-[#00620f] text-[length:var(--font-size\/h6,18px)] tracking-[var(--letter-spacing\/h6,0.15px)]" data-node-id="4081:1664">
          arrow-left
        </p>
        <p className="font-['Inter:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/link,16px)] tracking-[var(--letter-spacing\/link,0.5px)]" data-node-id="4081:1660">
          Back
        </p>
      </a>
    </div>
  );
}

/*
These styles are contained in the design: Foundation /Orange/Light: #FEF6E6, noise light bg: Effect(type: NOISE, radius: 4), Typography/Heading/H2: Font(family: "Big Shoulders Display", style: Black, size: 64, weight: 900, lineHeight: 1.1200000047683716, letterSpacing: -0.5), Foundation /Orange/Normal :hover: #DA9801, Typography/Heading/H4: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h4, weight: 700, lineHeight: 1.2000000476837158, letterSpacing: 0.25), Colors/Neutral/Body: #2B2B2B, Typography/Body/Body: Font(family: "Inter", style: Regular, size: font-size/body, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Colors/Neutral/White: #FFFFFF, Typography/Button/Button: Font(family: "Inter", style: Medium, size: font-size/button, weight: 500, lineHeight: 1.600000023841858, letterSpacing: letter-spacing/button), Colors/Primary/Green: #00620F, Colors/Neutral/Title: #032B06, Typography/Button/Link: Font(family: "Inter", style: Medium, size: font-size/link, weight: 500, lineHeight: 1.600000023841858, letterSpacing: letter-spacing/link).
*/
