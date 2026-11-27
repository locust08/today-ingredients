const imgLine2 = "/images/shared/form-step-line.svg";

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

export default function Form() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[24px] items-start p-[48px] relative rounded-[20px] size-full" data-node-id="4259:1581" data-name="Form">
      <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-node-id="4259:1657" data-name="Section Header">
        <div className="bg-[#f2a901] content-stretch flex items-start px-[12px] py-[6px] relative rounded-[4px] shrink-0" data-node-id="4259:1658" data-name="badge">
          <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h5,22px)] whitespace-nowrap" data-node-id="I4259:1658;4105:2121">
            Talk to Us
          </p>
        </div>
        <p className="[word-break:break-word] capitalize font-['Big_Shoulders_Display:Black'] font-black leading-[1.12] min-w-full relative shrink-0 text-[#032b06] text-[64px] tracking-[-0.5px] w-[min-content]" data-node-id="4259:1659">
          Engineered for Perfect Crunch
        </p>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] min-w-full not-italic relative shrink-0 text-[#2b2b2b] text-[length:var(--font-size\/body,16px)] w-[min-content]" data-node-id="4259:1660">
          Explore our core breadcrumb styles designed for food manufacturers, Horeca operators and distributors.
        </p>
      </div>
      <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full" data-node-id="4259:1583" data-name="Frame">
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="4259:1584" data-name="step-indicator">
          <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0" data-node-id="4259:1585">
            <div className="bg-[#00620f] content-stretch flex flex-col items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-node-id="4259:1586" data-name="dot-active">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#f5f5f5] text-[14px] whitespace-nowrap" data-node-id="4259:1587">
                1
              </p>
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.5] not-italic relative shrink-0 text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/overline,12px)] tracking-[0.5px] whitespace-nowrap" data-node-id="4259:1588">
              Step 1
            </p>
          </div>
          <div className="flex-[1_0_0] h-0 min-w-px relative" data-node-id="4259:1589">
            <div className="absolute inset-[-1px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine2} />
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0" data-node-id="4259:1590">
            <div className="border border-[#b0ceb5] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[16px] shrink-0 size-[32px]" data-node-id="4259:1591" data-name="dot-inactive">
              <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#2b2b2b] text-[14px] whitespace-nowrap" data-node-id="4259:1592">
                2
              </p>
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.5] not-italic relative shrink-0 text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/overline,12px)] tracking-[0.5px] whitespace-nowrap" data-node-id="4259:1593">
              Step 2
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" data-node-id="4259:1594" data-name="Frame">
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-node-id="4259:1595" data-name="Frame">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4259:1596" data-name="Field-Full Name">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="4259:1597" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4259:1598">
                  Full Name
                </p>
              </div>
              <div className="border-[var(--border\/default,#666)] border-b border-solid content-stretch flex h-[38px] items-center pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4259:1599" data-name="Input-Container" />
            </div>
          </div>
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-node-id="4259:1606" data-name="Frame">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4259:1607" data-name="Field-Email Address">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="4259:1608" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4259:1609">
                  Email Address
                </p>
              </div>
              <div className="border-[var(--border\/default,#666)] border-b border-solid content-stretch flex h-[38px] items-center pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4259:1610" data-name="Input-Container" />
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4259:1612" data-name="Field-Phone Number">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="4259:1613" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4259:1614">
                  Phone Number
                </p>
              </div>
              <div className="border-[var(--border\/default,#666)] border-b border-solid content-stretch flex h-[38px] items-center pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4259:1615" data-name="Input-Container" />
            </div>
          </div>
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-node-id="4259:1617" data-name="Frame">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4259:1618" data-name="Field-Email Address">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="4259:1619" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4259:1620">
                  Company Name
                </p>
              </div>
              <div className="border-[var(--border\/default,#666)] border-b border-solid content-stretch flex h-[38px] items-center pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4259:1621" data-name="Input-Container" />
            </div>
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4259:1623" data-name="Field-Phone Number">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="4259:1624" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4259:1625">
                  Business Type
                </p>
              </div>
              <div className="[word-break:break-word] border-[var(--border\/default,#666)] border-b border-solid content-stretch flex items-center leading-[1.6] not-italic pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4259:1626" data-name="Input-Container">
                <p className="flex-[1_0_0] font-['Inter:Regular'] font-normal min-w-px relative text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/body,16px)]" data-node-id="4259:1628">
                  Select Type
                </p>
                <p className="font-['Font_Awesome_6_Free:Solid'] relative shrink-0 text-[#2b2b2b] text-[16px] text-center whitespace-nowrap" data-node-id="4259:1629">
                  chevron-down
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-node-id="4259:1630" data-name="Frame">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4259:1631" data-name="Field-Phone Number">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="4259:1632" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4259:1633">
                  Country
                </p>
              </div>
              <div className="[word-break:break-word] border-[var(--border\/default,#666)] border-b border-solid content-stretch flex items-center leading-[1.6] not-italic pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4259:1634" data-name="Input-Container">
                <p className="flex-[1_0_0] font-['Inter:Regular'] font-normal min-w-px relative text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/body,16px)]" data-node-id="4259:1635">
                  Select Country
                </p>
                <p className="font-['Font_Awesome_6_Free:Solid'] relative shrink-0 text-[#2b2b2b] text-[16px] text-center whitespace-nowrap" data-node-id="4259:1636">
                  chevron-down
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-node-id="4259:1643" data-name="Frame">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4259:1649" data-name="Field-Phone Number">
              <div className="content-stretch flex items-center relative shrink-0" data-node-id="4259:1650" data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4259:1651">
                  Company Address
                </p>
              </div>
              <div className="border-[var(--border\/default,#666)] border-b border-solid content-stretch flex h-[56px] items-center pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4259:1652" data-name="Input-Container" />
            </div>
          </div>
        </div>
        <Button className="bg-[var(--action\/hover,#00580e)] content-stretch drop-shadow-[4px_4px_0px_#f28e01] flex gap-[15px] items-center justify-center px-[20px] py-[10px] relative rounded-[60px] shrink-0 w-full" icon={false} label="Next" />
      </div>
    </div>
  );
}

/*
These styles are contained in the design: Colors/Neutral/Title: #032B06, Typography/Heading/H5: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h5, weight: 700, lineHeight: 1.25, letterSpacing: 0), Foundation /Orange/Normal: #F2A901, Typography/Heading/H2: Font(family: "Big Shoulders Display", style: Black, size: 64, weight: 900, lineHeight: 1.1200000047683716, letterSpacing: -0.5), Colors/Neutral/Body: #2B2B2B, Typography/Body/Body: Font(family: "Inter", style: Regular, size: font-size/body, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Colors/Neutral/Body - Light: #F5F5F5, Colors/Primary/Green: #00620F, Typography/Body/Overline: Font(family: "Inter", style: Medium, size: font-size/overline, weight: 500, lineHeight: 1.5, letterSpacing: 0.5), Foundation /Green/Light :active: #B0CEB5, Colors/Neutral/White: #FFFFFF, Typography/Button/Button: Font(family: "Inter", style: Medium, size: font-size/button, weight: 500, lineHeight: 1.600000023841858, letterSpacing: letter-spacing/button).
*/
