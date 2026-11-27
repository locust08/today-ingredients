const imgLine2 = "/images/home/enquiry-step-line.svg";
const imgEnquirySection = "/images/home/enquiry-bg.png";
const imgRectangle34 = "/images/home/wave-enquiry-top.svg";

type ButtonProps = {
  className?: string;
  icon?: boolean;
  label?: string;
  state?: "Hover";
  style?: "Primary";
};

function Button({ className, icon = true, label = "Button Label", state = "Hover", style = "Primary" }: ButtonProps) {
  return (
    <div className={className || "bg-[var(--action\\/hover,#00580e)] content-stretch drop-shadow-[4px_4px_0px_#f28e01] flex gap-[15px] items-center justify-center px-[20px] py-[10px] relative rounded-[60px]"} data-node-id="104:64">
      <p className="font-['Inter:Medium'] font-medium leading-[1.6] relative shrink-0 text-[length:var(--font-size\/button,16px)] tracking-[var(--letter-spacing\/button,1.5px)]" data-node-id="104:65">
        {label}
      </p>
      {icon && (
        <p className="font-['Font_Awesome_6_Free:Solid'] leading-[1.3] relative shrink-0 text-[length:var(--font-size\/h6,18px)] tracking-[var(--letter-spacing\/h6,0.15px)]" data-node-id="86:323">
          chevron-down
        </p>
      )}
    </div>
  );
}

type FormProps = {
  className?: string;
  property1?: "Default";
};

function Form({ className, property1 = "Default" }: FormProps) {
  return (
    <div className={className || "bg-white content-stretch flex flex-col gap-[24px] items-start p-[48px] relative rounded-[20px] w-[715px]"} data-node-id="4172:2345">
      <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full" data-node-id="4171:2024" data-name="Frame">
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="4171:2252" data-name="step-indicator">
          <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0" data-node-id="4171:2253">
            <div className="bg-[#00620f] content-stretch flex flex-col items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-node-id="4171:2254" data-name="dot-active">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#f5f5f5] text-[14px] whitespace-nowrap" data-node-id="4171:2255">
                1
              </p>
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.5] not-italic relative shrink-0 text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/overline,12px)] tracking-[0.5px] whitespace-nowrap" data-node-id="4171:2256">
              Step 1
            </p>
          </div>
          <div className="flex-[1_0_0] h-0 min-w-px relative" data-node-id="4171:2257">
            <div className="absolute inset-[-1px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine2} />
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0" data-node-id="4171:2258">
            <div className="border border-[#b0ceb5] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-node-id="4171:2259" data-name="dot-inactive">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#2b2b2b] text-[14px] whitespace-nowrap" data-node-id="4171:2260">
                2
              </p>
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.5] not-italic relative shrink-0 text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/overline,12px)] tracking-[0.5px] whitespace-nowrap" data-node-id="4171:2261">
              Step 2
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-node-id="4171:2032" data-name="Frame">
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-node-id="4171:2033" data-name="Frame">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4171:2034" data-name="Field-Full Name">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="4171:2035" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4171:2036">
                  Full Name
                </p>
              </div>
              <div className="border-[var(--border\/default,#666)] border-b border-solid content-stretch flex h-[38px] items-center pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4171:2037" data-name="Input-Container" />
            </div>
          </div>
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-node-id="4171:2044" data-name="Frame">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4171:2045" data-name="Field-Email Address">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="4171:2046" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4171:2047">
                  Email Address
                </p>
              </div>
              <div className="border-[var(--border\/default,#666)] border-b border-solid content-stretch flex h-[38px] items-center pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4171:2048" data-name="Input-Container" />
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4171:2050" data-name="Field-Phone Number">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="4171:2051" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4171:2052">
                  Phone Number
                </p>
              </div>
              <div className="border-[var(--border\/default,#666)] border-b border-solid content-stretch flex h-[38px] items-center pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4171:2053" data-name="Input-Container" />
            </div>
          </div>
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-node-id="4171:2055" data-name="Frame">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4171:2056" data-name="Field-Email Address">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="4171:2057" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4171:2058">
                  Company Name
                </p>
              </div>
              <div className="border-[var(--border\/default,#666)] border-b border-solid content-stretch flex h-[38px] items-center pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4171:2059" data-name="Input-Container" />
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4171:2061" data-name="Field-Phone Number">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="4171:2062" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4171:2063">
                  Business Type
                </p>
              </div>
              <div className="[word-break:break-word] border-[var(--border\/default,#666)] border-b border-solid content-stretch flex items-center leading-[1.6] not-italic pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4171:2064" data-name="Input-Container">
                <p className="flex-[1_0_0] font-['Inter:Regular'] font-normal min-w-px relative text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/body,16px)]" data-node-id="4171:2095">
                  Select Type
                </p>
                <p className="font-['Font_Awesome_6_Free:Solid'] relative shrink-0 text-[#2b2b2b] text-[16px] text-center whitespace-nowrap" data-node-id="4171:2096">
                  chevron-down
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-node-id="4171:2066" data-name="Frame">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4216:1943" data-name="Field-Phone Number">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="4216:1944" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4216:1945">
                  Country
                </p>
              </div>
              <div className="[word-break:break-word] border-[var(--border\/default,#666)] border-b border-solid content-stretch flex items-center leading-[1.6] not-italic pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4216:1946" data-name="Input-Container">
                <p className="flex-[1_0_0] font-['Inter:Regular'] font-normal min-w-px relative text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/body,16px)]" data-node-id="4216:1947">
                  Select Country
                </p>
                <p className="font-['Font_Awesome_6_Free:Solid'] relative shrink-0 text-[#2b2b2b] text-[16px] text-center whitespace-nowrap" data-node-id="4216:1948">
                  chevron-down
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-node-id="4171:2082" data-name="Frame">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4171:2088" data-name="Field-Phone Number">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="4171:2089" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4171:2090">
                  Company Address
                </p>
              </div>
              <div className="border-[var(--border\/default,#666)] border-b border-solid content-stretch flex h-[56px] items-center pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4171:2091" data-name="Input-Container" />
            </div>
          </div>
        </div>
        <Button className="bg-[var(--action\/hover,#00580e)] content-stretch cursor-pointer drop-shadow-[4px_4px_0px_#f28e01] flex gap-[15px] items-center justify-center px-[20px] py-[10px] relative rounded-[60px] shrink-0 w-full" icon={false} label="Next" />
      </div>
    </div>
  );
}

export default function EnquirySection() {
  return (
    <div className="relative size-full" data-node-id="4119:2075" data-name="Enquiry Section">
      <div aria-hidden className="absolute inset-0 pointer-events-none">
        <img alt="" className="absolute max-w-none object-cover size-full" src={imgEnquirySection} />
        <div className="absolute bg-[rgba(0,0,0,0.7)] inset-0" />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[340px] top-[120px] w-[480px]" data-node-id="4119:2076" data-name="Section Header">
        <div className="bg-[#fdf2d9] content-stretch flex items-start px-[12px] py-[6px] relative rounded-[4px] shrink-0" data-node-id="4119:2077" data-name="badge">
          <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#00620f] text-[length:var(--font-size\/h5,22px)] whitespace-nowrap" data-node-id="I4119:2077;4111:1686">
            Contact Us
          </p>
        </div>
        <p className="[word-break:break-word] capitalize font-['Big_Shoulders_Display:Black'] font-black leading-[1.12] min-w-full relative shrink-0 text-[64px] text-white tracking-[-0.5px] w-[min-content]" data-node-id="4119:2078">
          Discuss Your Recipe Specs With Our Food Techs
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] max-w-[720px] min-w-full not-italic relative shrink-0 text-[length:var(--font-size\/body-large,18px)] text-[rgba(255,255,255,0.8)] w-[min-content]" data-node-id="4119:2079">{`Get in touch with our team for product details, quotations or export enquiries. Whether you require standard grades, specific colors, or customized packaging, our R&D lab is ready to formulate your ideal solution.`}</p>
      </div>
      <div className="absolute h-[100px] left-0 top-0 w-[1920px]" data-node-id="4119:2136">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRectangle34} />
      </div>
      <Form className="-translate-x-1/2 absolute bg-white content-stretch flex flex-col gap-[24px] items-start left-[calc(50%+262.5px)] p-[48px] rounded-[20px] top-[120px] w-[715px]" />
    </div>
  );
}

/*
These styles are contained in the design: Colors/Primary/Green: #00620F, Typography/Heading/H5: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h5, weight: 700, lineHeight: 1.25, letterSpacing: 0), Foundation /Orange/Light :hover: #FDF2D9, Typography/Heading/H2: Font(family: "Big Shoulders Display", style: Black, size: 64, weight: 900, lineHeight: 1.1200000047683716, letterSpacing: -0.5), Typography/Body/Body Large: Font(family: "Inter", style: Regular, size: font-size/body-large, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Colors/Primary/Yellow: #F2A901, Colors/Neutral/Body - Light: #F5F5F5, Typography/Body/Overline: Font(family: "Inter", style: Medium, size: font-size/overline, weight: 500, lineHeight: 1.5, letterSpacing: 0.5), Foundation /Green/Light :active: #B0CEB5, Colors/Neutral/Body: #2B2B2B, Colors/Neutral/Title: #032B06, Typography/Body/Body: Font(family: "Inter", style: Regular, size: font-size/body, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Colors/Neutral/White: #FFFFFF, Typography/Button/Button: Font(family: "Inter", style: Medium, size: font-size/button, weight: 500, lineHeight: 1.600000023841858, letterSpacing: letter-spacing/button).
*/
