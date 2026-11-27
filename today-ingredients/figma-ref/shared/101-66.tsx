type MenuItemProps = {
  className?: string;
  showIcon?: boolean;
  state?: "Default" | "Hover";
};

export default function MenuItem({ className, showIcon = true, state = "Default" }: MenuItemProps) {
  const isHover = state === "Hover";
  return (
    <div className={className || "content-stretch flex gap-[15px] items-center relative"} id={isHover ? "node-101_62" : "node-101_58"}>
      <p className={`font-["Inter:Medium"] font-medium leading-[1.6] relative shrink-0 ${isHover ? "[text-underline-position:from-font] decoration-from-font decoration-solid text-[#00620f] text-[16px] tracking-[1.5px] underline" : String.raw`text-[#fae18f] text-[length:var(--font-size\/button,16px)] tracking-[var(--letter-spacing\/button,1.5px)]`}`} id={isHover ? "node-101_63" : "node-101_59"}>
        Menu
      </p>
      {showIcon && (
        <p className="font-['Font_Awesome_6_Free:Solid'] leading-[1.3] relative shrink-0 text-[#f2a901] text-[length:var(--font-size\/h6,18px)] tracking-[var(--letter-spacing\/h6,0.15px)]" data-node-id="86:119">
          chevron-down
        </p>
      )}
    </div>
  );
}

/*
These styles are contained in the design: Colors/Neutral/Title - Light: #FAE18F, Typography/Button/Button: Font(family: "Inter", style: Medium, size: font-size/button, weight: 500, lineHeight: 1.600000023841858, letterSpacing: letter-spacing/button), Colors/Primary/Yellow: #F2A901, Colors/Primary/Green: #00620F.
*/
