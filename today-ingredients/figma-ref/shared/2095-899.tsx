const imgImage21 = "/images/shared/logo-today-ingredients.png";

type HeaderProps = {
  className?: string;
  background?: "Dark" | "Transparent";
};

export default function Header({ className, background = "Dark" }: HeaderProps) {
  const isTransparent = background === "Transparent";
  return (
    <div className={className || `content-stretch flex items-center justify-between pb-[10px] px-[50px] relative w-[1920px] ${isTransparent ? "" : "bg-[#002205]"}`} id={isTransparent ? "node-2095_892" : "node-112_236"}>
      <a className="block cursor-pointer h-[123px] relative shrink-0 w-[200px]" id={isTransparent ? "node-4006_695" : "node-4006_692"} data-name="image 21">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage21} />
      </a>
      <div className={`content-stretch flex gap-[40px] items-center relative shrink-0 ${isTransparent ? "" : "cursor-pointer"}`} id={isTransparent ? "node-2095_894" : "node-86_367"} data-name="Frame">
        <a className={`content-stretch flex gap-[15px] items-center relative shrink-0 ${isTransparent ? "cursor-pointer" : ""}`} id={isTransparent ? "node-2095_895" : "node-86_369"} data-name="Menu Item">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.6] not-italic relative shrink-0 text-[length:var(--font-size\/button,16px)] text-left text-white tracking-[var(--letter-spacing\/button,1.5px)] uppercase whitespace-nowrap" id={isTransparent ? "node-I2095_895-101_59" : "node-I86_369-101_59"}>
            About Us
          </p>
        </a>
        <div className={`[word-break:break-word] content-stretch flex gap-[15px] items-center leading-[0] not-italic relative shrink-0 uppercase whitespace-nowrap ${isTransparent ? "cursor-pointer" : ""}`} id={isTransparent ? "node-4119_2777" : "node-86_370"} data-name="Menu Item">
          <a className="block font-['Inter:Medium'] font-medium relative shrink-0 text-[length:var(--font-size\/button,16px)] text-white tracking-[var(--letter-spacing\/button,1.5px)]" id={isTransparent ? "node-I4119_2777-101_59" : "node-I86_370-101_59"}>
            <p className="leading-[1.6]">Products</p>
          </a>
          <button className="block font-['Font_Awesome_6_Free:Solid'] relative shrink-0 text-[#f2a901] text-[length:var(--font-size\/h6,18px)] text-left tracking-[var(--letter-spacing\/h6,0.15px)]" id={isTransparent ? "node-I4119_2777-86_119" : "node-I86_370-86_119"}>
            <p className="leading-[1.3]">chevron-down</p>
          </button>
        </div>
        <a className={`content-stretch flex gap-[15px] items-center relative shrink-0 ${isTransparent ? "cursor-pointer" : ""}`} id={isTransparent ? "node-4017_7730" : "node-4017_7691"} data-name="Menu Item">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.6] not-italic relative shrink-0 text-[length:var(--font-size\/button,16px)] text-left text-white tracking-[var(--letter-spacing\/button,1.5px)] uppercase whitespace-nowrap" id={isTransparent ? "node-I4017_7730-101_59" : "node-I4017_7691-101_59"}>
            OEM Breadcrumbs Solution
          </p>
        </a>
        {background === "Dark" && (
          <button className="[word-break:break-word] content-stretch flex gap-[15px] items-center not-italic relative shrink-0 text-left uppercase whitespace-nowrap" data-node-id="2007:698" data-name="Menu Item">
            <p className="font-['Inter:Medium'] font-medium leading-[1.6] relative shrink-0 text-[length:var(--font-size\/button,16px)] text-white tracking-[var(--letter-spacing\/button,1.5px)]" data-node-id="I2007:698;101:59">
              Resources
            </p>
            <p className="font-['Font_Awesome_6_Free:Solid'] leading-[1.3] relative shrink-0 text-[#f2a901] text-[length:var(--font-size\/h6,18px)] tracking-[var(--letter-spacing\/h6,0.15px)]" data-node-id="I2007:698;86:119">
              chevron-down
            </p>
          </button>
        )}
        {isTransparent && (
          <div className="[word-break:break-word] content-stretch flex gap-[15px] items-center not-italic relative shrink-0 uppercase whitespace-nowrap" data-node-id="2095:897" data-name="Menu Item">
            <p className="font-['Inter:Medium'] font-medium leading-[1.6] relative shrink-0 text-[length:var(--font-size\/button,16px)] text-white tracking-[var(--letter-spacing\/button,1.5px)]" data-node-id="I2095:897;101:59">
              Resources
            </p>
            <p className="font-['Font_Awesome_6_Free:Solid'] leading-[1.3] relative shrink-0 text-[#f2a901] text-[length:var(--font-size\/h6,18px)] tracking-[var(--letter-spacing\/h6,0.15px)]" data-node-id="I2095:897;86:119">
              chevron-down
            </p>
          </div>
        )}
      </div>
      <div className="[word-break:break-word] bg-[var(--action\/hover,#00580e)] content-stretch drop-shadow-[4px_4px_0px_#f28e01] flex gap-[15px] items-center justify-center not-italic px-[20px] py-[10px] relative rounded-[60px] shrink-0 text-white uppercase whitespace-nowrap" id={isTransparent ? "node-2095_898" : "node-86_372"} data-name="Button">
        <p className="font-['Inter:Medium'] font-medium leading-[1.6] relative shrink-0 text-[length:var(--font-size\/button,16px)] tracking-[var(--letter-spacing\/button,1.5px)]" id={isTransparent ? "node-I2095_898-104_65" : "node-I86_372-104_65"}>
          Contact Us
        </p>
        <p className="font-['Font_Awesome_6_Free:Solid'] leading-[1.3] relative shrink-0 text-[length:var(--font-size\/h6,18px)] tracking-[var(--letter-spacing\/h6,0.15px)]" id={isTransparent ? "node-I2095_898-86_323" : "node-I86_372-86_323"}>
          file-pen
        </p>
      </div>
    </div>
  );
}

/*
These styles are contained in the design: Colors/Neutral/White: #FFFFFF, Typography/Button/Button: Font(family: "Inter", style: Medium, size: font-size/button, weight: 500, lineHeight: 1.600000023841858, letterSpacing: letter-spacing/button), Colors/Primary/Yellow: #F2A901, Foundation /Green/Darker: #002205.
*/
