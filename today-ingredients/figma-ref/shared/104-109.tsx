type ButtonProps = {
  className?: string;
  icon?: boolean;
  label?: string;
  state?: "Default" | "Hover" | "Pressed" | "Disabled";
  style?: "Primary" | "Secondary" | "Outline";
};

export default function Button({ className, icon = true, label = "Button Label", state = "Hover", style = "Primary" }: ButtonProps) {
  const isOutlineAndDefault = style === "Outline" && state === "Default";
  const isOutlineAndDisabled = style === "Outline" && state === "Disabled";
  const isOutlineAndHover = style === "Outline" && state === "Hover";
  const isOutlineAndPressed = style === "Outline" && state === "Pressed";
  const isPrimaryAndDisabled = style === "Primary" && state === "Disabled";
  const isPrimaryAndPressed = style === "Primary" && state === "Pressed";
  const isSecondaryAndDefault = style === "Secondary" && state === "Default";
  const isSecondaryAndDisabled = style === "Secondary" && state === "Disabled";
  const isSecondaryAndHover = style === "Secondary" && state === "Hover";
  const isSecondaryAndPressed = style === "Secondary" && state === "Pressed";
  return (
    <div className={className || `content-stretch flex gap-[15px] items-center justify-center px-[20px] py-[10px] relative rounded-[60px] ${isOutlineAndDisabled ? "border-[#b0ceb5] border-[1.5px] border-solid opacity-50 shadow-[4px_4px_0px_0px_#0b260f] text-[#2b2b2b]" : isOutlineAndPressed ? "bg-[#00620f] border-[1.5px] border-black border-solid drop-shadow-[4px_4px_0px_#0b260f] text-black" : isOutlineAndHover ? "bg-[#b0ceb5] border-[#b0ceb5] border-[1.5px] border-solid drop-shadow-[4px_4px_0px_#0b260f] text-[#2b2b2b]" : isOutlineAndDefault ? "bg-[#b0ceb5] border border-[#004a0b] border-solid drop-shadow-[4px_4px_0px_#0b260f] text-[#032b06]" : isSecondaryAndDisabled ? "bg-[#bca96b] drop-shadow-[4px_4px_0px_#004e0c] opacity-40 text-[#fae18f]" : isSecondaryAndPressed ? "bg-[#c28701] drop-shadow-[4px_4px_0px_#004e0c] text-white" : isSecondaryAndHover ? "bg-[#da9801] drop-shadow-[4px_4px_0px_#004e0c] text-white" : isSecondaryAndDefault ? "bg-[#f2a901] drop-shadow-[4px_4px_0px_#004e0c] text-white" : isPrimaryAndDisabled ? String.raw`bg-[var(--brand\/primary,#00620f)] drop-shadow-[4px_4px_0px_#f28e01] opacity-40 text-white` : isPrimaryAndPressed ? String.raw`bg-[var(--brand\/primary-active,#004e0c)] drop-shadow-[4px_4px_0px_#f28e01] text-white` : String.raw`bg-[var(--action\/hover,#00580e)] drop-shadow-[4px_4px_0px_#f28e01] text-white`}`} id={isOutlineAndDisabled ? "node-104_94" : isOutlineAndPressed ? "node-104_91" : isOutlineAndHover ? "node-104_88" : isOutlineAndDefault ? "node-104_85" : isSecondaryAndDisabled ? "node-104_82" : isSecondaryAndPressed ? "node-104_79" : isSecondaryAndHover ? "node-104_76" : isSecondaryAndDefault ? "node-104_73" : isPrimaryAndDisabled ? "node-104_70" : isPrimaryAndPressed ? "node-104_67" : "node-104_64"}>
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

/*
These styles are contained in the design: Colors/Neutral/White: #FFFFFF, Typography/Button/Button: Font(family: "Inter", style: Medium, size: font-size/button, weight: 500, lineHeight: 1.600000023841858, letterSpacing: letter-spacing/button), Foundation /Orange/Normal: #F2A901, Foundation /Orange/Normal :hover: #DA9801, Foundation /Orange/Normal :active: #C28701, Colors/Neutral/Title - Light: #FAE18F, Foundation /Yellow/Dark: #BCA96B, Colors/Neutral/Title: #032B06, Foundation /Green/Light :active: #B0CEB5, Foundation /Green/Dark: #004A0B, Colors/Neutral/Body: #2B2B2B, Colors/Primary/Green: #00620F.
*/
