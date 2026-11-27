const imgImage41 = "/images/about/halal-logo.png";
const imgImage42 = "/images/about/iso-22000-logo.png";
const imgRectangle28 = "/images/about/recognition-top-wave.svg";

export default function RecognitionSection() {
  return (
    <div className="bg-[#f2a901] relative size-full" data-node-id="4014:946" data-name="Recognition_Section">
      <div className="absolute bg-[#f2a901] h-[699px] left-0 top-0 w-[1920px]" data-node-id="4111:1658" />
      <div className="absolute content-stretch flex flex-col gap-[15px] items-start left-[340px] right-[340px] top-[163px]" data-node-id="4014:947" data-name="Frame">
        <div className="bg-[#e6efe7] content-stretch flex items-start px-[12px] py-[6px] relative rounded-[4px] shrink-0" data-node-id="4119:2071" data-name="badge">
          <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#00620f] text-[length:var(--font-size\/h5,22px)] whitespace-nowrap" data-node-id="I4119:2071;4099:2056">{`Compliance & Trust`}</p>
        </div>
        <p className="[word-break:break-word] capitalize font-['Big_Shoulders_Display:Black'] font-black leading-[1.12] min-w-full relative shrink-0 text-[#002205] text-[64px] tracking-[-0.5px] w-[min-content]" data-node-id="4014:950">
          Recognition and Certifications
        </p>
      </div>
      <div className="absolute content-stretch flex gap-[32px] h-[276px] items-start left-[340px] right-[340px] top-[346px]" data-node-id="4014:952" data-annotations="make the boxes slide in one by one" data-name="Frame">
        <div className="bg-white border border-[#e6efe7] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px p-[40px] relative rounded-[16px]" data-node-id="4014:953" data-name="Halal_Card">
          <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="4014:954" data-name="Frame">
            <div className="relative rounded-[100px] shrink-0 size-[120px]" data-node-id="4045:1624" data-name="image 41">
              <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[100px] size-full" src={imgImage41} />
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Big_Shoulders_Display:Bold'] font-bold gap-[4px] items-start min-w-px relative whitespace-nowrap" data-node-id="4014:957" data-name="Frame">
              <p className="leading-[1.2] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h4,28px)] tracking-[0.25px]" data-node-id="4014:958">
                Halal Certified
              </p>
              <p className="leading-[1.3] relative shrink-0 text-[#00620f] text-[length:var(--font-size\/h6,18px)] tracking-[0.15px]" data-node-id="4014:959">
                BY JAKIM MALAYSIA
              </p>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[#2b2b2b] text-[length:var(--font-size\/body,16px)] w-full" data-node-id="4014:960">
            Ensures our products meet strict dietary and manufacturing standards required by Muslim consumers globally.
          </p>
        </div>
        <div className="bg-white border border-[#e6efe7] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-w-px p-[40px] relative rounded-[16px]" data-node-id="4014:961" data-name="ISO_Card">
          <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="4014:962" data-name="Frame">
            <div className="relative rounded-[100px] shrink-0 size-[120px]" data-node-id="4045:1622" data-name="image 42">
              <div className="absolute inset-0 overflow-hidden pointer-events-none rounded-[100px]">
                <img alt="" className="absolute left-[-12.67%] max-w-none size-[124.34%] top-[-12.94%]" src={imgImage42} />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col font-['Big_Shoulders_Display:Bold'] font-bold gap-[4px] items-start min-w-px relative whitespace-nowrap" data-node-id="4014:965" data-name="Frame">
              <p className="leading-[1.2] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h4,28px)] tracking-[0.25px]" data-node-id="4014:966">
                ISO 22000 Certified
              </p>
              <p className="leading-[1.3] relative shrink-0 text-[#00620f] text-[length:var(--font-size\/h6,18px)] tracking-[0.15px]" data-node-id="4014:967">
                FOOD SAFETY MANAGEMENT
              </p>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[#2b2b2b] text-[length:var(--font-size\/body,16px)] w-full" data-node-id="4014:968">
            Guarantees that our food safety management systems meet demanding international specifications and preventative auditing.
          </p>
        </div>
      </div>
      <div className="absolute bottom-[599px] flex h-[100px] items-center justify-center left-0 w-[1920px]" data-node-id="4111:1655">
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
These styles are contained in the design: Colors/Primary/Yellow: #F2A901, Colors/Primary/Green: #00620F, Typography/Heading/H5: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h5, weight: 700, lineHeight: 1.25, letterSpacing: 0), Foundation /Green/Light: #E6EFE7, Foundation /Green/Darker: #002205, Typography/Heading/H2: Font(family: "Big Shoulders Display", style: Black, size: 64, weight: 900, lineHeight: 1.1200000047683716, letterSpacing: -0.5), Colors/Neutral/Title: #032B06, Typography/Heading/H4: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h4, weight: 700, lineHeight: 1.2000000476837158, letterSpacing: 0.25), Typography/Heading/H6: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h6, weight: 700, lineHeight: 1.2999999523162842, letterSpacing: 0.15000000596046448), Colors/Neutral/Body: #2B2B2B, Typography/Body/Body: Font(family: "Inter", style: Regular, size: font-size/body, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Colors/Neutral/White: #FFFFFF, Foundation /Green/Dark: #004A0B.
*/
