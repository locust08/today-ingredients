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

type FormProps = {
  className?: string;
  property1?: "Default" | "Variant2";
};

export default function Form({ className, property1 = "Default" }: FormProps) {
  const isDefault = property1 === "Default";
  const isVariant2 = property1 === "Variant2";
  return (
    <div className={className || "bg-white content-stretch flex flex-col gap-[24px] items-start p-[48px] relative rounded-[20px] w-[715px]"} id={isVariant2 ? "node-4172_2347" : "node-4172_2345"}>
      <div className="content-stretch flex flex-col gap-[48px] items-start relative shrink-0 w-full" id={isVariant2 ? "node-4172_2422" : "node-4171_2024"} data-name="Frame">
        <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" id={isVariant2 ? "node-4172_2423" : "node-4171_2252"} data-name="step-indicator">
          <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0" id={isVariant2 ? "node-4172_2424" : "node-4171_2253"}>
            <div className={`content-stretch flex flex-col items-center justify-center relative rounded-[16px] shrink-0 size-[32px] ${isVariant2 ? "border border-[#b0ceb5] border-solid" : "bg-[#00620f]"}`} id={isVariant2 ? "node-4172_2425" : "node-4171_2254"} data-name="dot-active">
              <p className={`[word-break:break-word] font-["Inter:Bold"] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] whitespace-nowrap ${isVariant2 ? "text-[#2b2b2b]" : "text-[#f5f5f5]"}`} id={isVariant2 ? "node-4172_2426" : "node-4171_2255"}>
                1
              </p>
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.5] not-italic relative shrink-0 text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/overline,12px)] tracking-[0.5px] whitespace-nowrap" id={isVariant2 ? "node-4172_2427" : "node-4171_2256"}>
              Step 1
            </p>
          </div>
          <div className="flex-[1_0_0] h-0 min-w-px relative" id={isVariant2 ? "node-4172_2428" : "node-4171_2257"}>
            <div className="absolute inset-[-1px_0_0_0]">
              <img alt="" className="block max-w-none size-full" src={imgLine2} />
            </div>
          </div>
          <div className="content-stretch flex flex-col gap-[12px] items-center relative shrink-0" id={isVariant2 ? "node-4172_2429" : "node-4171_2258"}>
            <div className={`content-stretch flex flex-col items-center justify-center relative rounded-[16px] shrink-0 size-[32px] ${isVariant2 ? "bg-[#00620f]" : "border border-[#b0ceb5] border-solid"}`} id={isVariant2 ? "node-4172_2430" : "node-4171_2259"} data-name="dot-inactive">
              <p className={`[word-break:break-word] font-["Inter:Bold"] font-bold leading-[normal] not-italic relative shrink-0 text-[14px] whitespace-nowrap ${isVariant2 ? "text-[#f5f5f5]" : "text-[#2b2b2b]"}`} id={isVariant2 ? "node-4172_2431" : "node-4171_2260"}>
                2
              </p>
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.5] not-italic relative shrink-0 text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/overline,12px)] tracking-[0.5px] whitespace-nowrap" id={isVariant2 ? "node-4172_2432" : "node-4171_2261"}>
              Step 2
            </p>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[32px] items-start relative shrink-0 w-full" id={isVariant2 ? "node-4172_2433" : "node-4171_2032"} data-name="Frame">
          <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" id={isVariant2 ? "node-4172_2434" : "node-4171_2033"} data-name="Frame">
            <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" id={isVariant2 ? "node-4172_2435" : "node-4171_2034"} data-annotations={isVariant2 ? 'I people click "Product Enquiry" the Interested product list will appear. They can select multiple products.\n\n  \n\nIf click "Export / Distribution", text field "Destination Address" will appear.\n\n  \n\nIf click "OEM/ Custom Formulation" and "General Enquiry" will just display the message field' : undefined} data-name="Field-Full Name">
              <div className="content-stretch flex items-center relative shrink-0" id={isVariant2 ? "node-4172_2436" : "node-4171_2035"} data-name="Frame">
                <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" id={isVariant2 ? "node-4172_2437" : "node-4171_2036"}>
                  {isVariant2 ? "Enquiry Type" : "Full Name"}
                </p>
              </div>
              {isDefault && <div className="border-[var(--border\/default,#666)] border-b border-solid content-stretch flex h-[38px] items-center pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4171:2037" data-name="Input-Container" />}
              {isVariant2 && (
                <div className="[word-break:break-word] gap-x-[12px] gap-y-[12px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(2,fit-content(100%))] leading-[1.6] not-italic relative shrink-0 w-full" data-node-id="4172:2441">
                  <div className="content-stretch flex gap-[10px] items-center justify-self-stretch relative self-start shrink-0" data-node-id="4172:2442" data-name="Input-Container">
                    <p className="font-['Font_Awesome_6_Free:Solid'] relative shrink-0 text-[#00620f] text-[16px] text-center whitespace-nowrap" data-node-id="4172:2443">
                      circle
                    </p>
                    <p className="flex-[1_0_0] font-['Inter:Regular'] font-normal min-w-px relative text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/body,16px)]" data-node-id="4172:2444">
                      Product Enquiry
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[10px] items-center justify-self-stretch relative self-start shrink-0" data-node-id="4172:2445" data-name="Input-Container">
                    <p className="font-['Font_Awesome_6_Free:Regular'] relative shrink-0 text-[#2b2b2b] text-[16px] text-center whitespace-nowrap" data-node-id="4172:2446">
                      circle
                    </p>
                    <p className="flex-[1_0_0] font-['Inter:Regular'] font-normal min-w-px relative text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/body,16px)]" data-node-id="4172:2447">
                      Export / Distribution
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[10px] items-center justify-self-stretch relative self-start shrink-0" data-node-id="4172:2448" data-name="Input-Container">
                    <p className="font-['Font_Awesome_6_Free:Regular'] relative shrink-0 text-[#2b2b2b] text-[16px] text-center whitespace-nowrap" data-node-id="4172:2449">
                      circle
                    </p>
                    <p className="flex-[1_0_0] font-['Inter:Regular'] font-normal min-w-px relative text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/body,16px)]" data-node-id="4172:2450">
                      OEM / Custom Formulation
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[10px] items-center justify-self-stretch relative self-start shrink-0" data-node-id="4172:2451" data-name="Input-Container">
                    <p className="font-['Font_Awesome_6_Free:Regular'] relative shrink-0 text-[#2b2b2b] text-[16px] text-center whitespace-nowrap" data-node-id="4172:2452">
                      circle
                    </p>
                    <p className="flex-[1_0_0] font-['Inter:Regular'] font-normal min-w-px relative text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/body,16px)]" data-node-id="4172:2453">
                      General Enquiry
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
          {isDefault && (
            <>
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
            </>
          )}
          {isVariant2 && (
            <>
              <div className="content-stretch flex flex-col gap-[12px] items-start relative shrink-0 w-full" data-node-id="4172:2466" data-name="Field-Email Address">
                <div className="content-stretch flex items-center relative shrink-0" data-node-id="4172:2467" data-name="Frame">
                  <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4172:2468">
                    Interested Products
                  </p>
                </div>
                <div className="[word-break:break-word] gap-x-[12px] gap-y-[12px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[repeat(3,fit-content(100%))] leading-[1.6] not-italic relative shrink-0 w-full" data-node-id="4172:2469">
                  <div className="content-stretch flex gap-[10px] items-center justify-self-stretch relative self-start shrink-0" data-node-id="4172:2470" data-name="Input-Container">
                    <p className="font-['Font_Awesome_6_Free:Regular'] relative shrink-0 text-[#2b2b2b] text-[16px] text-center whitespace-nowrap" data-node-id="4172:2471">
                      square
                    </p>
                    <p className="flex-[1_0_0] font-['Inter:Regular'] font-normal min-w-px relative text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/body,16px)]" data-node-id="4172:2472">
                      UK Breadcrumbs
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[10px] items-center justify-self-stretch relative self-start shrink-0" data-node-id="4172:2473" data-name="Input-Container">
                    <p className="font-['Font_Awesome_6_Free:Regular'] relative shrink-0 text-[#2b2b2b] text-[16px] text-center whitespace-nowrap" data-node-id="4172:2474">
                      square
                    </p>
                    <p className="flex-[1_0_0] font-['Inter:Regular'] font-normal min-w-px relative text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/body,16px)]" data-node-id="4172:2475">
                      Japanese Medium Breadcrumbs
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[10px] items-center justify-self-stretch relative self-start shrink-0" data-node-id="4172:2476" data-name="Input-Container">
                    <p className="font-['Font_Awesome_6_Free:Regular'] relative shrink-0 text-[#2b2b2b] text-[16px] text-center whitespace-nowrap" data-node-id="4172:2477">
                      square
                    </p>
                    <p className="flex-[1_0_0] font-['Inter:Regular'] font-normal min-w-px relative text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/body,16px)]" data-node-id="4172:2478">
                      Harder Breadcrumbs
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[10px] items-center justify-self-stretch relative self-start shrink-0" data-node-id="4172:2479" data-name="Input-Container">
                    <p className="font-['Font_Awesome_6_Free:Regular'] relative shrink-0 text-[#2b2b2b] text-[16px] text-center whitespace-nowrap" data-node-id="4172:2480">
                      square
                    </p>
                    <p className="flex-[1_0_0] font-['Inter:Regular'] font-normal min-w-px relative text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/body,16px)]" data-node-id="4172:2481">
                      Japanese Style Breadcrumbs
                    </p>
                  </div>
                  <div className="content-stretch flex gap-[10px] items-center justify-self-stretch relative self-start shrink-0" data-node-id="4172:2482" data-name="Input-Container">
                    <p className="font-['Font_Awesome_6_Free:Regular'] relative shrink-0 text-[#2b2b2b] text-[16px] text-center whitespace-nowrap" data-node-id="4172:2483">
                      square
                    </p>
                    <p className="flex-[1_0_0] font-['Inter:Regular'] font-normal min-w-px relative text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/body,16px)]" data-node-id="4172:2484">
                      Medium Hard Breadcrumbs
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[32px] items-start relative shrink-0 w-full" data-node-id="4172:2485" data-name="Frame">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px relative" data-node-id="4172:2491" data-name="Field-Phone Number">
                  <div className="content-stretch flex items-center relative shrink-0" data-node-id="4172:2492" data-name="Frame">
                    <p className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[1.6] not-italic relative shrink-0 text-[#032b06] text-[16px] whitespace-nowrap" data-node-id="4172:2493">
                      Message / Product Requirements
                    </p>
                  </div>
                  <div className="border-[var(--border\/default,#666)] border-b border-solid content-stretch flex h-[56px] items-center pb-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="4172:2494" data-name="Input-Container" />
                </div>
              </div>
              <div className="[word-break:break-word] content-stretch flex gap-[10px] items-start leading-[1.6] not-italic relative shrink-0 w-full" data-node-id="4172:2496" data-name="Input-Container">
                <p className="font-['Font_Awesome_6_Free:Regular'] relative shrink-0 text-[#2b2b2b] text-[16px] text-center whitespace-nowrap" data-node-id="4172:2497">
                  square
                </p>
                <p className="flex-[1_0_0] font-['Inter:Regular'] font-normal min-w-px relative text-[color:var(--text\/secondary,#666)] text-[length:var(--font-size\/body,16px)]" data-node-id="4172:2498">
                  I agree to the Privacy Policy and consent to being contacted regarding my enquiry.
                </p>
              </div>
            </>
          )}
        </div>
        {isDefault && <Button className="bg-[var(--action\/hover,#00580e)] content-stretch cursor-pointer drop-shadow-[4px_4px_0px_#f28e01] flex gap-[15px] items-center justify-center px-[20px] py-[10px] relative rounded-[60px] shrink-0 w-full" icon={false} label="Next" />}
        {isVariant2 && (
          <div className="content-stretch flex gap-[48px] items-start relative shrink-0 w-full" data-node-id="4172:2633">
            <button className="bg-[#b0ceb5] border-[1.5px] border-[var(--border\/accent,#00620f)] border-solid content-stretch cursor-pointer drop-shadow-[4px_4px_0px_#0b260f] flex flex-[1_0_0] gap-[15px] items-center justify-center min-w-px px-[20px] py-[10px] relative rounded-[50px]" data-node-id="4172:2966" data-name="Button">
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.6] not-italic relative shrink-0 text-[color:var(--text\/accent,#00620f)] text-[length:var(--font-size\/button,16px)] text-left tracking-[var(--letter-spacing\/button,1.5px)] uppercase whitespace-nowrap" data-node-id="4172:2967">
                Previous
              </p>
            </button>
            <div className="[word-break:break-word] bg-[var(--action\/hover,#00580e)] content-stretch drop-shadow-[4px_4px_0px_#f28e01] flex flex-[1_0_0] gap-[15px] items-center justify-center min-w-px not-italic px-[20px] py-[10px] relative rounded-[60px] text-white uppercase whitespace-nowrap" data-node-id="4172:2630" data-name="Button">
              <p className="font-['Inter:Medium'] font-medium leading-[1.6] relative shrink-0 text-[length:var(--font-size\/button,16px)] tracking-[var(--letter-spacing\/button,1.5px)]" data-node-id="I4172:2630;104:65">
                Submit
              </p>
              <p className="font-['Font_Awesome_6_Free:Solid'] leading-[1.3] relative shrink-0 text-[length:var(--font-size\/h6,18px)] tracking-[var(--letter-spacing\/h6,0.15px)]" data-node-id="I4172:2630;86:323">
                envelope
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/*
These styles are contained in the design: Colors/Neutral/Body - Light: #F5F5F5, Colors/Primary/Green: #00620F, Typography/Body/Overline: Font(family: "Inter", style: Medium, size: font-size/overline, weight: 500, lineHeight: 1.5, letterSpacing: 0.5), Foundation /Green/Light :active: #B0CEB5, Colors/Neutral/Body: #2B2B2B, Colors/Neutral/Title: #032B06, Typography/Body/Body: Font(family: "Inter", style: Regular, size: font-size/body, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Colors/Neutral/White: #FFFFFF, Typography/Button/Button: Font(family: "Inter", style: Medium, size: font-size/button, weight: 500, lineHeight: 1.600000023841858, letterSpacing: letter-spacing/button).
*/
