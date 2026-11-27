const imgProductImage = "/images/home/product-uk-breadcrumbs.png";
const imgProductImage1 = "/images/home/product-harder-breadcrumbs.png";
const imgProductImage2 = "/images/home/product-medium-hard-breadcrumbs-1.png";
const imgProductImage3 = "/images/home/product-medium-hard-breadcrumbs-2.png";
const imgProductImage4 = "/images/home/product-japanese-medium-breadcrumbs.png";
const imgProductImage5 = "/images/home/product-japanese-style-breadcrumbs.png";
const imgRectangle28 = "/images/home/wave-products-top.svg";

type ArrowButtonProps = {
  className?: string;
  direction?: "Left" | "Right";
  state?: "Default";
};

function ArrowButton({ className, direction = "Left", state = "Default" }: ArrowButtonProps) {
  const isRightAndDefault = direction === "Right" && state === "Default";
  return (
    <div className={className || "bg-[#00620f] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[60px] size-[60px]"} id={isRightAndDefault ? "node-4068_2218" : "node-4068_2212"}>
      <p className="[word-break:break-word] font-['Font_Awesome_6_Free:Solid'] leading-[1.6] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" id={isRightAndDefault ? "node-4068_2219" : "node-4068_2213"}>
        {isRightAndDefault ? "arrow-right" : "arrow-left"}
      </p>
    </div>
  );
}

export default function ProductHighlightsSection() {
  return (
    <div className="bg-[#fef6e6] relative size-full" data-node-id="4040:1842" data-name="Product Highlights Section">
      <div className="absolute bg-[#fef6e6] h-[1107px] left-0 top-0 w-[1920px]" data-node-id="4119:1706" />
      <div className="absolute content-stretch flex gap-[204px] items-end left-[339px] top-[160px]" data-node-id="4119:1710">
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-[898px]" data-node-id="4040:1897" data-name="Section Header">
          <div className="bg-[#f2a901] content-stretch flex items-start px-[12px] py-[6px] relative rounded-[4px] shrink-0" data-node-id="4111:1698" data-name="badge">
            <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h5,22px)] whitespace-nowrap" data-node-id="I4111:1698;4105:2121">
              Product Highlights
            </p>
          </div>
          <p className="[word-break:break-word] capitalize font-['Big_Shoulders_Display:Black'] font-black leading-[1.12] min-w-full relative shrink-0 text-[#032b06] text-[64px] tracking-[-0.5px] w-[min-content]" data-node-id="4040:1900">
            Engineered for Perfect Crunch
          </p>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[length:var(--font-size\/body,16px)] w-[min-content]" data-node-id="4040:1902">
            Explore our core breadcrumb styles designed for food manufacturers, Horeca operators and distributors.
          </p>
        </div>
        <div className="content-stretch flex gap-[20px] items-center relative shrink-0" data-node-id="4068:2240" data-name="arrows">
          <ArrowButton className="bg-[#00620f] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[60px] shrink-0 size-[60px]" />
          <ArrowButton className="bg-[#00620f] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[60px] shrink-0 size-[60px]" direction="Right" />
        </div>
      </div>
      <div className="absolute content-stretch flex gap-[20px] items-start left-[339px] top-[380px] w-[1581px]" data-node-id="4119:2893" data-name="Products Scroll">
        <div className="bg-[#003b09] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0" data-node-id="4119:2894" data-name="Product Card Big">
          <div className="h-[453px] relative rounded-[16px] shrink-0 w-[600px]" data-node-id="I4119:2894;4111:1643" data-name="Product Image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgProductImage} />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[15px] items-start p-[30px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-full" data-node-id="I4119:2894;4111:1644" data-name="Card Content">
            <p className="font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.2] min-w-full relative shrink-0 text-[#fae18f] text-[length:var(--font-size\/h4,28px)] tracking-[0.25px] w-[min-content]" data-node-id="I4119:2894;4111:1645">
              UK Breadcrumbs
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[#f5f5f5] text-[length:var(--font-size\/body-small,14px)] w-[min-content]" data-node-id="I4119:2894;4111:1650">
              Grainy, hard-textured breadcrumbs for frozen food and industrial coating applications.
            </p>
            <div className="content-stretch flex gap-[10px] items-center not-italic relative shrink-0 uppercase whitespace-nowrap" data-node-id="I4119:2894;4119:2796" data-name="underlined button">
              <p className="font-['Inter:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#f2a901] text-[length:var(--font-size\/link,16px)] tracking-[var(--letter-spacing\/link,0.5px)]" data-node-id="I4119:2894;4119:2796;4119:2056">
                Product Details
              </p>
              <p className="font-['Font_Awesome_6_Free:Solid'] leading-[1.3] relative shrink-0 text-[length:var(--font-size\/h6,18px)] text-white tracking-[var(--letter-spacing\/h6,0.15px)]" data-node-id="I4119:2894;4119:2796;4119:2746">
                arrow-right
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#003b09] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] self-stretch shrink-0" data-node-id="4119:2895" data-name="Product Card Big">
          <div className="h-[453px] relative rounded-[16px] shrink-0 w-[600px]" data-node-id="I4119:2895;4111:1643" data-name="Product Image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgProductImage1} />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[15px] items-start p-[30px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-full" data-node-id="I4119:2895;4111:1644" data-name="Card Content">
            <p className="font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.2] min-w-full relative shrink-0 text-[#fae18f] text-[length:var(--font-size\/h4,28px)] tracking-[0.25px] w-[min-content]" data-node-id="I4119:2895;4111:1645">
              Harder Breadcrumbs
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[#f5f5f5] text-[length:var(--font-size\/body-small,14px)] w-[min-content]" data-node-id="I4119:2895;4111:1650">{`Firm breadcrumbs for frozen food, poultry and meat product applications. `}</p>
            <div className="content-stretch flex gap-[10px] items-center not-italic relative shrink-0 uppercase whitespace-nowrap" data-node-id="I4119:2895;4119:2796" data-name="underlined button">
              <p className="font-['Inter:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#f2a901] text-[length:var(--font-size\/link,16px)] tracking-[var(--letter-spacing\/link,0.5px)]" data-node-id="I4119:2895;4119:2796;4119:2056">
                Product Details
              </p>
              <p className="font-['Font_Awesome_6_Free:Solid'] leading-[1.3] relative shrink-0 text-[length:var(--font-size\/h6,18px)] text-white tracking-[var(--letter-spacing\/h6,0.15px)]" data-node-id="I4119:2895;4119:2796;4119:2746">
                arrow-right
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#003b09] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0" data-node-id="4119:2896" data-name="Product Card Big">
          <div className="h-[453px] relative rounded-[16px] shrink-0 w-[600px]" data-node-id="I4119:2896;4111:1643" data-name="Product Image">
            <div aria-hidden className="absolute inset-0 pointer-events-none rounded-[16px]">
              <img alt="" className="absolute max-w-none object-cover rounded-[16px] size-full" src={imgProductImage2} />
              <img alt="" className="absolute max-w-none object-cover rounded-[16px] size-full" src={imgProductImage3} />
            </div>
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[15px] items-start p-[30px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-full" data-node-id="I4119:2896;4111:1644" data-name="Card Content">
            <p className="font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.2] min-w-full relative shrink-0 text-[#fae18f] text-[length:var(--font-size\/h4,28px)] tracking-[0.25px] w-[min-content]" data-node-id="I4119:2896;4111:1645">
              Medium Hard Breadcrumbs
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[#f5f5f5] text-[length:var(--font-size\/body-small,14px)] w-[min-content]" data-node-id="I4119:2896;4111:1650">{`Balanced breadcrumbs for fast food, Western food and marine product applications. `}</p>
            <div className="content-stretch flex gap-[10px] items-center not-italic relative shrink-0 uppercase whitespace-nowrap" data-node-id="I4119:2896;4119:2796" data-name="underlined button">
              <p className="font-['Inter:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#f2a901] text-[length:var(--font-size\/link,16px)] tracking-[var(--letter-spacing\/link,0.5px)]" data-node-id="I4119:2896;4119:2796;4119:2056">
                Product Details
              </p>
              <p className="font-['Font_Awesome_6_Free:Solid'] leading-[1.3] relative shrink-0 text-[length:var(--font-size\/h6,18px)] text-white tracking-[var(--letter-spacing\/h6,0.15px)]" data-node-id="I4119:2896;4119:2796;4119:2746">
                arrow-right
              </p>
            </div>
          </div>
        </div>
        <a className="bg-[#003b09] content-stretch cursor-pointer flex flex-col items-start overflow-clip relative rounded-[16px] shrink-0" data-node-id="4119:2897" data-name="Product Card Big">
          <div className="h-[453px] relative rounded-[16px] shrink-0 w-[600px]" data-node-id="I4119:2897;4111:1643" data-name="Product Image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgProductImage4} />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[15px] items-start p-[30px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 text-left w-full" data-node-id="I4119:2897;4111:1644" data-name="Card Content">
            <p className="font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.2] min-w-full relative shrink-0 text-[#fae18f] text-[length:var(--font-size\/h4,28px)] tracking-[0.25px] w-[min-content]" data-node-id="I4119:2897;4111:1645">
              Japanese Medium Breadcrumbs
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[#f5f5f5] text-[length:var(--font-size\/body-small,14px)] w-[min-content]" data-node-id="I4119:2897;4111:1650">
              Medium Japanese-style breadcrumbs for fast food, Western food and marine products.
            </p>
            <div className="content-stretch flex gap-[10px] items-center not-italic relative shrink-0 uppercase whitespace-nowrap" data-node-id="I4119:2897;4119:2796" data-name="underlined button">
              <p className="font-['Inter:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#f2a901] text-[length:var(--font-size\/link,16px)] tracking-[var(--letter-spacing\/link,0.5px)]" data-node-id="I4119:2897;4119:2796;4119:2056">
                Product Details
              </p>
              <p className="font-['Font_Awesome_6_Free:Solid'] leading-[1.3] relative shrink-0 text-[length:var(--font-size\/h6,18px)] text-white tracking-[var(--letter-spacing\/h6,0.15px)]" data-node-id="I4119:2897;4119:2796;4119:2746">
                arrow-right
              </p>
            </div>
          </div>
        </a>
        <div className="bg-[#003b09] content-stretch flex flex-col items-start overflow-clip relative rounded-[16px] self-stretch shrink-0" data-node-id="4119:2898" data-name="Product Card Big">
          <div className="h-[453px] relative rounded-[16px] shrink-0 w-[600px]" data-node-id="I4119:2898;4111:1643" data-name="Product Image">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[16px] size-full" src={imgProductImage5} />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[15px] items-start p-[30px] relative rounded-tl-[16px] rounded-tr-[16px] shrink-0 w-full" data-node-id="I4119:2898;4111:1644" data-name="Card Content">
            <p className="font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.2] min-w-full relative shrink-0 text-[#fae18f] text-[length:var(--font-size\/h4,28px)] tracking-[0.25px] w-[min-content]" data-node-id="I4119:2898;4111:1645">
              Japanese Style Breadcrumbs
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[#f5f5f5] text-[length:var(--font-size\/body-small,14px)] w-[min-content]" data-node-id="I4119:2898;4111:1650">
              Slim, long Japanese-style breadcrumbs for crisp, light and premium coatings.
            </p>
            <div className="content-stretch flex gap-[10px] items-center not-italic relative shrink-0 uppercase whitespace-nowrap" data-node-id="I4119:2898;4119:2796" data-name="underlined button">
              <p className="font-['Inter:Medium'] font-medium leading-[1.6] relative shrink-0 text-[#f2a901] text-[length:var(--font-size\/link,16px)] tracking-[var(--letter-spacing\/link,0.5px)]" data-node-id="I4119:2898;4119:2796;4119:2056">
                Product Details
              </p>
              <p className="font-['Font_Awesome_6_Free:Solid'] leading-[1.3] relative shrink-0 text-[length:var(--font-size\/h6,18px)] text-white tracking-[var(--letter-spacing\/h6,0.15px)]" data-node-id="I4119:2898;4119:2796;4119:2746">
                arrow-right
              </p>
            </div>
          </div>
        </div>
        <div className="bg-[#d9d9d9] h-[200px] opacity-0 relative shrink-0 w-[50px]" data-node-id="4119:2947" />
      </div>
      <div className="absolute flex h-[100px] items-center justify-center left-0 top-0 w-[1920px]" data-node-id="4119:1714">
        <div className="-scale-y-100 flex-none">
          <div className="h-[100px] relative w-[1920px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle28} />
          </div>
        </div>
      </div>
    </div>
  );
}

/*
These styles are contained in the design: Foundation /Orange/Light: #FEF6E6, noise light bg: Effect(type: NOISE, radius: 4), Colors/Neutral/Title: #032B06, Typography/Heading/H5: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h5, weight: 700, lineHeight: 1.25, letterSpacing: 0), Foundation /Orange/Normal: #F2A901, Typography/Heading/H2: Font(family: "Big Shoulders Display", style: Black, size: 64, weight: 900, lineHeight: 1.1200000047683716, letterSpacing: -0.5), Colors/Neutral/Body: #2B2B2B, Typography/Body/Body: Font(family: "Inter", style: Regular, size: font-size/body, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Colors/Neutral/White: #FFFFFF, Foundation /Green/Normal: #00620F, Colors/Primary/Light Yellow: #FAE18F, Typography/Heading/H4: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h4, weight: 700, lineHeight: 1.2000000476837158, letterSpacing: 0.25), Colors/Neutral/Body - Light: #F5F5F5, Typography/Body/Body Small: Font(family: "Inter", style: Regular, size: font-size/body-small, weight: 400, lineHeight: 1.5499999523162842, letterSpacing: 0), Colors/Primary/Yellow: #F2A901, Typography/Button/Link: Font(family: "Inter", style: Medium, size: font-size/link, weight: 500, lineHeight: 1.600000023841858, letterSpacing: letter-spacing/link), Foundation /Green/Dark :hover: #003B09, Noise green bg: Effect(type: NOISE, radius: 4).
*/
