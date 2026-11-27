type BadgeProps = {
  className?: string;
  property1?: "Yellowbg" | "lightgreen" | "lightyellow";
};

export default function Badge({ className, property1 = "lightgreen" }: BadgeProps) {
  const isLightyellow = property1 === "lightyellow";
  const isYellowbg = property1 === "Yellowbg";
  return (
    <div className={className || `content-stretch flex items-start px-[12px] py-[6px] relative rounded-[4px] ${isYellowbg ? "bg-[#f2a901]" : isLightyellow ? "bg-[#fdf2d9]" : "bg-[#e6efe7]"}`} id={isYellowbg ? "node-4105_2120" : isLightyellow ? "node-4111_1685" : "node-4099_2057"}>
      <p className={`${String.raw`[word-break:break-word] font-["Big_Shoulders_Display:Bold"] font-bold leading-[1.25] relative shrink-0 text-[length:var(--font-size\/h5,22px)] whitespace-nowrap `}${isYellowbg ? "text-[#032b06]" : "text-[#00620f]"}`} id={isYellowbg ? "node-4105_2121" : isLightyellow ? "node-4111_1686" : "node-4099_2056"}>
        Substitle
      </p>
    </div>
  );
}

/*
These styles are contained in the design: Colors/Primary/Green: #00620F, Typography/Heading/H5: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h5, weight: 700, lineHeight: 1.25, letterSpacing: 0), Foundation /Green/Light: #E6EFE7, Foundation /Orange/Light :hover: #FDF2D9, Colors/Neutral/Title: #032B06, Foundation /Orange/Normal: #F2A901.
*/
