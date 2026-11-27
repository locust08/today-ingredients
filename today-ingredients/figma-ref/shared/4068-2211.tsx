type ArrowButtonProps = {
  className?: string;
  direction?: "Left" | "Right";
  state?: "Default" | "Hover" | "Active";
};

export default function ArrowButton({ className, direction = "Left", state = "Default" }: ArrowButtonProps) {
  const isLeftAndActive = direction === "Left" && state === "Active";
  const isLeftAndHover = direction === "Left" && state === "Hover";
  const isRightAndActive = direction === "Right" && state === "Active";
  const isRightAndDefault = direction === "Right" && state === "Default";
  const isRightAndHover = direction === "Right" && state === "Hover";
  return (
    <div className={className || `content-stretch flex flex-col items-center justify-center p-[10px] relative rounded-[60px] size-[60px] ${state === "Active" ? "bg-[#004e0c] opacity-70" : state === "Hover" ? "bg-[#00580e] opacity-85" : "bg-[#00620f]"}`} id={isRightAndActive ? "node-4068_2222" : isRightAndHover ? "node-4068_2220" : isRightAndDefault ? "node-4068_2218" : isLeftAndActive ? "node-4068_2216" : isLeftAndHover ? "node-4068_2214" : "node-4068_2212"}>
      <p className="[word-break:break-word] font-['Font_Awesome_6_Free:Solid'] leading-[1.6] not-italic relative shrink-0 text-[16px] text-center text-white whitespace-nowrap" id={isRightAndActive ? "node-4068_2223" : isRightAndHover ? "node-4068_2221" : isRightAndDefault ? "node-4068_2219" : isLeftAndActive ? "node-4068_2217" : isLeftAndHover ? "node-4068_2215" : "node-4068_2213"}>
        {direction === "Right" ? "arrow-right" : direction === "Left" && ["Hover", "Active"].includes(state) ? "arrow-left" : "arrow-left"}
      </p>
    </div>
  );
}

/*
These styles are contained in the design: Colors/Neutral/White: #FFFFFF, Foundation /Green/Normal: #00620F, Foundation /Green/Normal :hover: #00580E, Foundation /Green/Normal :active: #004E0C.
*/
