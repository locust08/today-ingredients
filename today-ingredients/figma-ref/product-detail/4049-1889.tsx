const imgRectangle = "/images/product-detail/specs-product-description.png";
const imgRectangle28 = "/images/product-detail/specs-top-wave.svg";

type ProductAdditionalInformationProps = {
  className?: string;
  property1?: "Default";
};

function ProductAdditionalInformation({ className, property1 = "Default" }: ProductAdditionalInformationProps) {
  return (
    <div className={className || "content-stretch flex gap-[50px] items-start relative"} data-node-id="4159:1779">
      <div className="border-[#fdf2d9] border-r border-solid content-stretch flex flex-col gap-[10px] items-start pr-[30px] relative shrink-0 w-[315px]" data-node-id="4159:1762" data-name="tab-bar">
        <div className="bg-[#00620f] content-stretch flex flex-col items-start px-[20px] py-[10px] relative rounded-[50px] shrink-0 w-full" data-node-id="4159:1768" data-name="tab-flake-size">
          <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#fae18f] text-[length:var(--font-size\/h5,22px)] w-full" data-node-id="4159:1769">
            Product Description
          </p>
        </div>
        <button className="bg-[#d9e7db] content-stretch cursor-pointer flex flex-col items-start px-[20px] py-[10px] relative rounded-[50px] shrink-0 w-full" data-node-id="4159:1766" data-name="tab-colour-profile">
          <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h5,22px)] text-left w-full" data-node-id="4159:1767">{`Flake Size & Needle Shape`}</p>
        </button>
        <button className="bg-[#d9e7db] content-stretch cursor-pointer flex flex-col items-start px-[20px] py-[10px] relative rounded-[50px] shrink-0 w-full" data-node-id="4159:1770" data-name="tab-colour-profile">
          <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h5,22px)] text-left w-full" data-node-id="4159:1771">
            Colour Profile
          </p>
        </button>
        <button className="bg-[#d9e7db] content-stretch cursor-pointer flex flex-col items-start px-[20px] py-[10px] relative rounded-[50px] shrink-0 w-full" data-node-id="4159:1772" data-name="tab-cooking-application">
          <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h5,22px)] text-left w-full" data-node-id="4159:1773">
            Cooking Application
          </p>
        </button>
      </div>
      <div className="bg-white border border-[#e6efe7] border-solid content-stretch flex flex-col gap-[30px] items-start p-[30px] relative rounded-[12px] shrink-0 w-[897px]" data-node-id="4159:1774" data-name="content-area">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-node-id="4159:1775" data-name="content-header">
          <p className="font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.2] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h4,28px)] tracking-[0.25px] w-full" data-node-id="4159:1776">
            A Japanese-Style Texture With Practical Versatility
          </p>
          <div className="font-['Inter:Regular'] font-normal leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[length:var(--font-size\/body,16px)] w-full whitespace-pre-wrap" data-node-id="4159:1777">
            <p className="leading-[1.6] mb-0">Japanese medium breadcrumbs offer a balanced Japanese-style coating that works across fast food, Western food and marine product applications. They help create a more textured and attractive surface while maintaining practical handling during food preparation and production.</p>
            <p className="leading-[1.6] mb-0 text-[16px]">​</p>
            <p className="leading-[1.6]">Compared with denser breadcrumbs, this category gives a lighter coating effect. Compared with longer Japanese-style breadcrumbs, it offers a more moderate finish that can be easier to apply across different product shapes.</p>
          </div>
        </div>
        <div className="h-[400px] relative rounded-[12px] shrink-0 w-full" data-node-id="4159:1778" data-name="Rectangle">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={imgRectangle} />
        </div>
      </div>
    </div>
  );
}

export default function SpecsSectionVariation3() {
  return (
    <div className="bg-[#003b09] relative size-full" data-node-id="4049:1889" data-name="Specs Section - Variation 3">
      <p className="-translate-x-1/2 [word-break:break-word] absolute capitalize font-['Big_Shoulders_Display:Black'] font-black leading-[1.12] left-1/2 text-[#fae18f] text-[64px] text-center top-[150px] tracking-[-0.5px] whitespace-nowrap" data-node-id="4049:1891">
        Product Technical Specifications
      </p>
      <div className="absolute flex h-[100px] items-center justify-center left-0 top-0 w-[1920px]" data-node-id="4081:1656">
        <div className="flex-none rotate-180">
          <div className="h-[100px] relative w-[1920px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle28} />
          </div>
        </div>
      </div>
      <ProductAdditionalInformation className="absolute content-stretch flex gap-[50px] items-start left-[340px] top-[272px]" />
    </div>
  );
}

/*
These styles are contained in the design: Colors/Neutral/Title - Light: #FAE18F, Typography/Heading/H2: Font(family: "Big Shoulders Display", style: Black, size: 64, weight: 900, lineHeight: 1.1200000047683716, letterSpacing: -0.5), Foundation /Orange/Light: #FEF6E6, noise light bg: Effect(type: NOISE, radius: 4), Typography/Heading/H5: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h5, weight: 700, lineHeight: 1.25, letterSpacing: 0), Colors/Primary/Green: #00620F, Colors/Neutral/Title: #032B06, Foundation /Green/Light :hover: #D9E7DB, Foundation /Orange/Light :hover: #FDF2D9, Typography/Heading/H4: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h4, weight: 700, lineHeight: 1.2000000476837158, letterSpacing: 0.25), Colors/Neutral/Body: #2B2B2B, Typography/Body/Body: Font(family: "Inter", style: Regular, size: font-size/body, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Colors/Neutral/White: #FFFFFF, Foundation /Green/Light: #E6EFE7, Foundation /Green/Dark :hover: #003B09.
*/
