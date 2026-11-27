const imgRectangle = "/images/oem/hero-bg.png";
const imgRectangle28 = "/images/oem/hero-bottom-wave.svg";

export default function Hero() {
  return (
    <div className="relative size-full" data-node-id="4030:1431" data-name="Hero">
      <div className="absolute h-[880px] left-0 top-0 w-[1920px]" data-node-id="4030:1432" data-name="Rectangle">
        <div aria-hidden className="absolute inset-0 pointer-events-none">
          <img alt="" className="absolute max-w-none object-cover size-full" src={imgRectangle} />
          <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(270deg, rgba(0, 0, 0, 0.8) 50.325%, rgba(0, 0, 0, 0.796) 51.33%, rgba(0, 0, 0, 0.783) 52.26%, rgba(0, 0, 0, 0.761) 53.127%, rgba(0, 0, 0, 0.732) 53.942%, rgba(0, 0, 0, 0.696) 54.717%, rgba(0, 0, 0, 0.652) 55.463%, rgba(0, 0, 0, 0.602) 56.191%, rgba(0, 0, 0, 0.545) 56.914%, rgba(0, 0, 0, 0.482) 57.643%, rgba(0, 0, 0, 0.414) 58.389%, rgba(0, 0, 0, 0.34) 59.164%, rgba(0, 0, 0, 0.261) 59.979%, rgba(0, 0, 0, 0.178) 60.845%, rgba(0, 0, 0, 0.091) 61.776%, rgba(0, 0, 0, 0) 62.781%)" }} />
        </div>
      </div>
      <div className="[word-break:break-word] absolute content-stretch flex flex-col gap-[32px] items-start left-[970px] top-[100px] w-[610px]" data-node-id="4030:1434" data-name="Frame">
        <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="4030:1435" data-name="Frame">
          <p className="capitalize font-['Big_Shoulders_Display:Black'] font-black leading-[1.12] relative shrink-0 text-[64px] text-white tracking-[-0.5px] w-full" data-node-id="4030:1438">{`OEM & Custom Breadcrumb Solutions`}</p>
          <p className="font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#fae18f] text-[length:var(--font-size\/h5,22px)] w-full" data-node-id="4030:1439">{`Custom breadcrumb formulations, R&D support and bulk supply for food manufacturers, central kitchens and export-ready brands.`}</p>
        </div>
        <div className="font-['Inter:Regular'] font-normal leading-[0] not-italic relative shrink-0 text-[length:var(--font-size\/body-large,18px)] text-white w-full whitespace-pre-wrap" data-node-id="4030:1441">
          <p className="leading-[1.6] mb-0">{`Today Ingredients Sdn. Bhd. supports B2B customers that need more than standard breadcrumb supply. Through our OEM and R&D support, we work with food manufacturers, central kitchens, importers and distributors to develop breadcrumb solutions based on product type, coating system, texture, colour, cooking method and production volume.`}</p>
          <p className="leading-[1.6] mb-0 text-[18px]">​</p>
          <p className="leading-[1.6]">Whether you are producing frozen foods, seafood products, meat and poultry items, fast food products or Japanese-style coated foods, we can help you identify the right breadcrumb style or develop a more suitable formulation.</p>
        </div>
      </div>
      <div className="absolute bottom-0 h-[100px] left-0 w-[1920px]" data-node-id="4077:1563">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle28} />
      </div>
    </div>
  );
}

/*
These styles are contained in the design: Colors/Neutral/White: #FFFFFF, Typography/Heading/H2: Font(family: "Big Shoulders Display", style: Black, size: 64, weight: 900, lineHeight: 1.1200000047683716, letterSpacing: -0.5), Colors/Primary/Light Yellow: #FAE18F, Typography/Heading/H5: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h5, weight: 700, lineHeight: 1.25, letterSpacing: 0), Typography/Body/Body Large: Font(family: "Inter", style: Regular, size: font-size/body-large, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Foundation /Orange/Light: #FEF6E6, noise light bg: Effect(type: NOISE, radius: 4).
*/
