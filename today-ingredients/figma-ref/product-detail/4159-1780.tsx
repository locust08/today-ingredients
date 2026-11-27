const imgRectangle = "/images/product-detail/specs-product-description.png";
const imgRectangle1 = "/images/product-detail/specs-flake-size.png";
const imgRectangle2 = "/images/product-detail/specs-colour-profile.png";
const imgRectangle3 = "/images/product-detail/specs-cooking-application.png";

type ProductAdditionalInformationProps = {
  className?: string;
  property1?: "Default" | "Variant2" | "Variant3" | "Variant4";
};

export default function ProductAdditionalInformation({ className, property1 = "Default" }: ProductAdditionalInformationProps) {
  const isVariant2 = property1 === "Variant2";
  const isVariant2OrVariant3OrVariant4 = ["Variant2", "Variant3", "Variant4"].includes(property1);
  const isVariant3 = property1 === "Variant3";
  const isVariant3OrVariant4 = ["Variant3", "Variant4"].includes(property1);
  const isVariant4 = property1 === "Variant4";
  return (
    <div className={className || "content-stretch flex gap-[50px] items-start relative"} id={isVariant4 ? "node-4159_1817" : isVariant3 ? "node-4159_1799" : isVariant2 ? "node-4159_1781" : "node-4159_1779"}>
      <div className="border-[#fdf2d9] border-r border-solid content-stretch flex flex-col gap-[10px] items-start pr-[30px] relative shrink-0 w-[315px]" id={isVariant4 ? "node-4159_1818" : isVariant3 ? "node-4159_1800" : isVariant2 ? "node-4159_1782" : "node-4159_1762"} data-name="tab-bar">
        {isVariant2OrVariant3OrVariant4 && (
          <button className="bg-[#e6efe7] content-stretch cursor-pointer flex flex-col items-start px-[20px] py-[10px] relative rounded-[50px] shrink-0 w-full" id={isVariant4 ? "node-4159_1822" : isVariant3 ? "node-4159_1804" : "node-4159_1786"} data-name="tab-flake-size">
            <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h5,22px)] text-left w-full" id={isVariant4 ? "node-4159_1823" : isVariant3 ? "node-4159_1805" : "node-4159_1787"}>
              Product Description
            </p>
          </button>
        )}
        {isVariant3OrVariant4 && (
          <button className="bg-[#d9e7db] content-stretch cursor-pointer flex flex-col items-start px-[20px] py-[10px] relative rounded-[50px] shrink-0 w-full" id={isVariant4 ? "node-4159_1824" : "node-4159_1806"} data-name="tab-colour-profile">
            <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h5,22px)] text-left w-full" id={isVariant4 ? "node-4159_1825" : "node-4159_1807"}>{`Flake Size & Needle Shape`}</p>
          </button>
        )}
        {["Variant2", "Variant3"].includes(property1) && (
          <div className="bg-[#00620f] content-stretch flex flex-col items-start px-[20px] py-[10px] relative rounded-[50px] shrink-0 w-full" id={isVariant3 ? "node-4159_1808" : "node-4159_1788"} data-name="tab-colour-profile">
            <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#fae18f] text-[length:var(--font-size\/h5,22px)] w-full" id={isVariant3 ? "node-4159_1809" : "node-4159_1789"}>
              {isVariant3 ? "Colour Profile" : isVariant2 ? "Flake Size & Needle Shape" : ""}
            </p>
          </div>
        )}
        {property1 === "Default" && (
          <div className="bg-[#00620f] content-stretch flex flex-col items-start px-[20px] py-[10px] relative rounded-[50px] shrink-0 w-full" data-node-id="4159:1768" data-name="tab-flake-size">
            <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#fae18f] text-[length:var(--font-size\/h5,22px)] w-full" data-node-id="4159:1769">
              Product Description
            </p>
          </div>
        )}
        {["Default", "Variant2"].includes(property1) && (
          <button className="bg-[#d9e7db] content-stretch cursor-pointer flex flex-col items-start px-[20px] py-[10px] relative rounded-[50px] shrink-0 w-full" id={isVariant2 ? "node-4159_1790" : "node-4159_1766"} data-name="tab-colour-profile">
            <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h5,22px)] text-left w-full" id={isVariant2 ? "node-4159_1791" : "node-4159_1767"}>
              {isVariant2 ? "Colour Profile" : "Flake Size & Needle Shape"}
            </p>
          </button>
        )}
        {["Default", "Variant4"].includes(property1) && (
          <button className="bg-[#d9e7db] content-stretch cursor-pointer flex flex-col items-start px-[20px] py-[10px] relative rounded-[50px] shrink-0 w-full" id={isVariant4 ? "node-4159_1826" : "node-4159_1770"} data-name="tab-colour-profile">
            <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h5,22px)] text-left w-full" id={isVariant4 ? "node-4159_1827" : "node-4159_1771"}>
              Colour Profile
            </p>
          </button>
        )}
        {["Default", "Variant2", "Variant3"].includes(property1) && (
          <button className="bg-[#d9e7db] content-stretch cursor-pointer flex flex-col items-start px-[20px] py-[10px] relative rounded-[50px] shrink-0 w-full" id={isVariant3 ? "node-4159_1810" : isVariant2 ? "node-4159_1792" : "node-4159_1772"} data-name="tab-cooking-application">
            <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h5,22px)] text-left w-full" id={isVariant3 ? "node-4159_1811" : isVariant2 ? "node-4159_1793" : "node-4159_1773"}>
              Cooking Application
            </p>
          </button>
        )}
        {isVariant4 && (
          <div className="bg-[#00620f] content-stretch flex flex-col items-start px-[20px] py-[10px] relative rounded-[50px] shrink-0 w-full" data-node-id="4159:1828" data-name="tab-cooking-application">
            <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[#fae18f] text-[length:var(--font-size\/h5,22px)] w-full" data-node-id="4159:1829">
              Cooking Application
            </p>
          </div>
        )}
      </div>
      <div className={`bg-white border border-[#e6efe7] border-solid content-stretch flex flex-col gap-[30px] items-start p-[30px] relative rounded-[12px] shrink-0 w-[897px] ${isVariant2OrVariant3OrVariant4 ? "h-[726px]" : ""}`} id={isVariant4 ? "node-4159_1830" : isVariant3 ? "node-4159_1812" : isVariant2 ? "node-4159_1794" : "node-4159_1774"} data-name="content-area">
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" id={isVariant4 ? "node-4159_1831" : isVariant3 ? "node-4159_1813" : isVariant2 ? "node-4159_1795" : "node-4159_1775"} data-name="content-header">
          <p className="font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.2] relative shrink-0 text-[#032b06] text-[length:var(--font-size\/h4,28px)] tracking-[0.25px] w-full" id={isVariant4 ? "node-4159_1832" : isVariant3 ? "node-4159_1814" : isVariant2 ? "node-4159_1796" : "node-4159_1776"}>
            {isVariant4 ? "Suitable for Fast Food, Western Food and Seafood" : isVariant3 ? "Clean and Appetising Coating Finishes" : isVariant2 ? "Medium Flake Profile With a Slightly Slim Shape" : "A Japanese-Style Texture With Practical Versatility"}
          </p>
          <div className="font-['Inter:Regular'] font-normal leading-[0] not-italic relative shrink-0 text-[#2b2b2b] text-[length:var(--font-size\/body,16px)] w-full whitespace-pre-wrap" id={isVariant4 ? "node-4159_1833" : isVariant3 ? "node-4159_1815" : isVariant2 ? "node-4159_1797" : "node-4159_1777"}>
            <p className="leading-[1.6] mb-0">{isVariant4 ? "Japanese medium breadcrumbs can be used for seafood products, fried fish, prawns, chicken cutlets, Western-style fried items, fast food products and central kitchen recipes. Their texture gives the product a crisp coating while keeping the appearance clean and balanced. " : isVariant3 ? "Japanese medium breadcrumbs can be used in colour profiles that support different final product styles. White or pale tones are suitable for a cleaner, more natural Japanese-style appearance after cooking." : isVariant2 ? "Japanese medium breadcrumbs have a slightly slim profile with moderate flake structure. They are less dense than standard industrial crumbs and less long than full Japanese-style panko." : "Japanese medium breadcrumbs offer a balanced Japanese-style coating that works across fast food, Western food and marine product applications. They help create a more textured and attractive surface while maintaining practical handling during food preparation and production."}</p>
            <p className="leading-[1.6] mb-0 text-[16px]">​</p>
            <p className={`leading-[1.6] ${isVariant4 ? "mb-0" : ""}`}>{isVariant4 ? "They are especially suitable when a business wants a Japanese-style crumb effect without using a very long or coarse panko. This makes them a flexible option for both local menus and export-oriented products. " : isVariant3 ? "Golden or warmer tones can be used when the finished product needs to look more cooked, crisp and appetising with shorter preparation time. This is useful for fast food, frozen seafood and central kitchen applications. " : isVariant2 ? "This makes them suitable for buyers who want a textured coating without an overly coarse or spiky appearance. They provide a balanced surface that works well for both foodservice presentation and commercial food production. " : "Compared with denser breadcrumbs, this category gives a lighter coating effect. Compared with longer Japanese-style breadcrumbs, it offers a more moderate finish that can be easier to apply across different product shapes."}</p>
            {isVariant4 && <p className="leading-[1.6]">{`For recipe ideas, they can be used in coated fish fillets, prawn cutlets, crispy chicken portions, seafood bites, croquettes and Japanese-inspired fried foods. `}</p>}
          </div>
        </div>
        <div className={`relative rounded-[12px] w-full ${isVariant3OrVariant4 ? "flex-[1_0_0] min-h-px" : "h-[400px] shrink-0"}`} id={isVariant4 ? "node-4159_1834" : isVariant3 ? "node-4159_1816" : isVariant2 ? "node-4159_1798" : "node-4159_1778"} data-name="Rectangle">
          <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none rounded-[12px] size-full" src={isVariant4 ? imgRectangle3 : isVariant3 ? imgRectangle2 : isVariant2 ? imgRectangle1 : imgRectangle} />
        </div>
      </div>
    </div>
  );
}

/*
These styles are contained in the design: Colors/Neutral/Title - Light: #FAE18F, Typography/Heading/H5: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h5, weight: 700, lineHeight: 1.25, letterSpacing: 0), Colors/Primary/Green: #00620F, Colors/Neutral/Title: #032B06, Foundation /Green/Light :hover: #D9E7DB, Foundation /Orange/Light :hover: #FDF2D9, Typography/Heading/H4: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h4, weight: 700, lineHeight: 1.2000000476837158, letterSpacing: 0.25), Colors/Neutral/Body: #2B2B2B, Typography/Body/Body: Font(family: "Inter", style: Regular, size: font-size/body, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Colors/Neutral/White: #FFFFFF, Foundation /Green/Light: #E6EFE7, Foundation /Green/Normal: #00620F.
*/
