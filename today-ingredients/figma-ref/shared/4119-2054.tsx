type UnderlinedButtonProps = {
  className?: string;
  property1?: "Default" | "Variant2";
};

export default function UnderlinedButton({ className, property1 = "Default" }: UnderlinedButtonProps) {
  const isVariant2 = property1 === "Variant2";
  return (
    <div className={className || "content-stretch flex gap-[10px] items-center relative"} id={isVariant2 ? "node-4119_2055" : "node-4119_2053"}>
      <p className={`${String.raw`font-["Inter:Medium"] font-medium leading-[1.6] relative shrink-0 text-[length:var(--font-size\/link,16px)] tracking-[var(--letter-spacing\/link,0.5px)] `}${isVariant2 ? "text-[#f2a901]" : "text-[#00620f]"}`} id={isVariant2 ? "node-4119_2056" : "node-4111_1618"}>
        Learn More
      </p>
      <p className="font-['Font_Awesome_6_Free:Solid'] leading-[1.3] relative shrink-0 text-[length:var(--font-size\/h6,18px)] text-white tracking-[var(--letter-spacing\/h6,0.15px)]" id={isVariant2 ? "node-4119_2746" : "node-4119_2748"}>
        arrow-right
      </p>
    </div>
  );
}

/*
These styles are contained in the design: Colors/Primary/Green: #00620F, Typography/Button/Link: Font(family: "Inter", style: Medium, size: font-size/link, weight: 500, lineHeight: 1.600000023841858, letterSpacing: letter-spacing/link), Colors/Neutral/White: #FFFFFF, Colors/Primary/Yellow: #F2A901.
*/
