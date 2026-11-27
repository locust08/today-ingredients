const imgEllipse5 = "/images/home/testimonial-avatar.png";
const imgFreshBreadCrumbsOnWhiteBackgroundCloseUp20260324232558Utc1 = "/images/home/testimonial-fresh-breadcrumbs.png";
const imgRectangle29 = "/images/home/wave-testimonials-top.svg";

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

export default function TestimonialsSection() {
  return (
    <div className="bg-[#f2a901] relative size-full" data-node-id="4007:612" data-name="Testimonials Section">
      <div className="absolute content-stretch flex flex-col gap-[16px] items-center left-[340px] right-[340px] top-[206px]" data-node-id="4007:613" data-name="Section Header">
        <div className="bg-[#e6efe7] content-stretch flex items-start px-[12px] py-[6px] relative rounded-[4px] shrink-0" data-node-id="4111:1702" data-name="badge">
          <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#00620f] text-[length:var(--font-size\/h5,22px)] whitespace-nowrap" data-node-id="I4111:1702;4099:2056">
            Industry Voices
          </p>
        </div>
        <p className="[word-break:break-word] capitalize font-['Big_Shoulders_Display:Black'] font-black leading-[1.12] min-w-full relative shrink-0 text-[#032b06] text-[64px] text-center tracking-[-0.5px] w-[min-content]" data-node-id="4007:616">
          What Our Partners Say
        </p>
      </div>
      <div className="absolute content-stretch flex items-center justify-between left-[340px] top-[434px] w-[1240px]" data-node-id="4077:1551" data-name="arrows">
        <ArrowButton className="bg-[#00620f] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[60px] shrink-0 size-[60px]" />
        <ArrowButton className="bg-[#00620f] content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[60px] shrink-0 size-[60px]" direction="Right" />
      </div>
      <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[30px] items-center left-1/2 rounded-[16px] top-[385px] w-[900px]" data-node-id="4007:619" data-annotations="autoplay the testimonials slider" data-name="Testimonial Card">
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.1] not-italic relative shrink-0 text-[#2b2b2b] text-[30px] text-center w-full" data-node-id="4007:622">{`"We swapped our imported Japanese panko to Today Ingredients three years ago. The crispness holds up much longer in the delivery container, and we've reduced oil absorption costs significantly."`}</p>
        <div className="content-stretch flex gap-[15px] items-center justify-center relative shrink-0 w-full" data-node-id="4007:623" data-name="Frame">
          <div className="relative shrink-0 size-[100px]" data-node-id="4081:1570">
            <img alt="" className="absolute block inset-0 max-w-none size-full" height="100" src={imgEllipse5} width="100" />
          </div>
          <div className="[word-break:break-word] content-stretch flex flex-col gap-[4px] items-center relative shrink-0" data-node-id="4081:1572">
            <p className="font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.2] relative shrink-0 text-[#002c07] text-[length:var(--font-size\/h4,28px)] tracking-[0.25px] w-full" data-node-id="4007:624">
              Chef Kenji Wong
            </p>
            <p className="font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[#00620f] text-[length:var(--font-size\/body-large,18px)] w-full" data-node-id="4007:626">
              Culinary Director, Katsu-Ya Restaurant Group
            </p>
          </div>
        </div>
      </div>
      <div className="absolute flex h-[100px] items-center justify-center left-0 top-0 w-[1920px]" data-node-id="4119:1718">
        <div className="-scale-y-100 flex-none">
          <div className="h-[100px] relative w-[1920px]">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle29} />
          </div>
        </div>
      </div>
      <div className="absolute bottom-[580px] h-[126px] right-[-34px] w-[189px]" data-node-id="4131:2997" data-annotations="make it slide in from right as user scroll" data-name="fresh-bread-crumbs-on-white-background-close-up-2026-03-24-23-25-58-utc 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFreshBreadCrumbsOnWhiteBackgroundCloseUp20260324232558Utc1} />
      </div>
      <div className="absolute bottom-[-10px] h-[210px] right-[1720px] w-[315px]" data-node-id="4131:3011" data-annotations="make it slide in from left as user scroll" data-name="fresh-bread-crumbs-on-white-background-close-up-2026-03-24-23-25-58-utc 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgFreshBreadCrumbsOnWhiteBackgroundCloseUp20260324232558Utc1} />
      </div>
    </div>
  );
}

/*
These styles are contained in the design: Colors/Primary/Green: #00620F, Typography/Heading/H5: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h5, weight: 700, lineHeight: 1.25, letterSpacing: 0), Foundation /Green/Light: #E6EFE7, Colors/Neutral/Title: #032B06, Typography/Heading/H2: Font(family: "Big Shoulders Display", style: Black, size: 64, weight: 900, lineHeight: 1.1200000047683716, letterSpacing: -0.5), Colors/Neutral/White: #FFFFFF, Foundation /Green/Normal: #00620F, Colors/Neutral/Body: #2B2B2B, Foundation/Green/Dark :active: #002C07, Typography/Heading/H4: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h4, weight: 700, lineHeight: 1.2000000476837158, letterSpacing: 0.25), Typography/Body/Body Large: Font(family: "Inter", style: Regular, size: font-size/body-large, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Foundation /Orange/Light: #FEF6E6, noise light bg: Effect(type: NOISE, radius: 4), Colors/Primary/Yellow: #F2A901.
*/
