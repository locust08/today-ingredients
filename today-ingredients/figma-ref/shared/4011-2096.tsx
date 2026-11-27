const imgImage21 = "/images/shared/logo-today-ingredients.png";
const imgIcon = "/images/shared/footer-icon-location.svg";
const imgIcon1 = "/images/shared/footer-icon-email.svg";
const imgIcon2 = "/images/shared/footer-icon-phone.svg";
const imgLine = "/images/shared/footer-divider-line.svg";
const imgLine1 = "/images/shared/footer-vertical-separator.svg";

type FooterProps = {
  className?: string;
  property1?: "Default";
};

export default function Footer({ className, property1 = "Default" }: FooterProps) {
  return (
    <div className={className || "bg-[#002c07] content-stretch flex flex-col gap-[50px] items-start pb-[40px] px-[50px] relative w-[1920px]"} data-node-id="93:56">
      <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-node-id="93:57" data-name="footer-columns">
        <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-[300px]" data-node-id="93:58" data-name="about">
          <a className="block cursor-pointer h-[123px] relative shrink-0 w-[200px]" data-node-id="4006:698" data-name="image 21">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage21} />
          </a>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.55] min-w-full not-italic relative shrink-0 text-[color:var(--text\/inverse,white)] text-[length:var(--font-size\/body-small,14px)] w-[min-content]" data-node-id="93:63">
            Today Ingredients is Malaysia’s first breadcrumbs manufacturer, supplying Halal-certified industrial and Japanese-style breadcrumbs for local and export markets.
          </p>
          <div className="content-stretch flex gap-[10px] items-start relative shrink-0" data-node-id="4011:1698" data-name="Social Medias">
            <div className="border-[#fdf2d9] border-[0.5px] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[50px] shrink-0 size-[60px]" data-node-id="4011:1699" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_6_Brands:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#f2a901] text-[length:var(--font-size\/body-large,18px)] text-center w-full" data-node-id="4011:1700">
                <p className="leading-[1.6]">facebook</p>
              </div>
            </div>
            <div className="border-[#fdf2d9] border-[0.5px] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[50px] shrink-0 size-[60px]" data-node-id="4011:1701" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_6_Brands:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#f2a901] text-[length:var(--font-size\/body-large,18px)] text-center w-full" data-node-id="4011:1702">
                <p className="leading-[1.6]">instagram</p>
              </div>
            </div>
            <div className="border-[#fdf2d9] border-[0.5px] border-solid content-stretch flex flex-col items-center justify-center relative rounded-[50px] shrink-0 size-[60px]" data-node-id="4011:1703" data-name="Container">
              <div className="[word-break:break-word] flex flex-col font-['Font_Awesome_6_Brands:Regular'] justify-center leading-[0] not-italic relative shrink-0 text-[#f2a901] text-[length:var(--font-size\/body-large,18px)] text-center w-full" data-node-id="4011:1704">
                <p className="leading-[1.6]">youtube</p>
              </div>
            </div>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[20px] items-start pt-[50px] relative shrink-0 text-[color:var(--text\/inverse,white)] w-[300px]" data-node-id="93:73" data-name="Quick Links">
          <p className="font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[length:var(--font-size\/h5,22px)] w-full" data-node-id="93:74">
            Quick Links
          </p>
          <div className="content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[10px] items-start not-italic relative shrink-0 text-[length:var(--font-size\/body,16px)] w-full" data-node-id="4011:1951">
            <a className="block cursor-pointer leading-[0] relative shrink-0 w-full" data-node-id="93:76">
              <p className="leading-[1.6]">About Us</p>
            </a>
            <a className="block cursor-pointer leading-[0] relative shrink-0 w-full" data-node-id="93:77">
              <p className="leading-[1.6]">Products</p>
            </a>
            <a className="block cursor-pointer leading-[0] relative shrink-0 w-full" data-node-id="93:78">
              <p className="leading-[1.6]">OEM Breadcrumbs Solutions</p>
            </a>
            <p className="leading-[1.6] relative shrink-0 w-full" data-node-id="4111:1625">
              Articles
            </p>
            <p className="leading-[1.6] relative shrink-0 w-full" data-node-id="4011:2169">{`News & Activity`}</p>
            <p className="leading-[1.6] relative shrink-0 w-full" data-node-id="4011:2180">
              Gallery
            </p>
            <p className="leading-[1.6] relative shrink-0 w-full" data-node-id="4011:2191">
              Career
            </p>
            <p className="leading-[1.6] relative shrink-0 w-full" data-node-id="93:79">
              Contact Us
            </p>
          </div>
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-col gap-[20px] items-start pt-[50px] relative shrink-0 text-[color:var(--text\/inverse,white)] w-[300px]" data-node-id="4011:2007" data-name="Quick Links">
          <p className="font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[length:var(--font-size\/h5,22px)] w-full" data-node-id="4011:2008">
            Products
          </p>
          <div className="content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[10px] items-start not-italic relative shrink-0 text-[length:var(--font-size\/body,16px)] w-full" data-node-id="4031:1503">
            <p className="leading-[1.6] relative shrink-0 w-full" data-node-id="4031:1504">
              UK Breadcrumbs
            </p>
            <p className="leading-[1.6] relative shrink-0 w-full" data-node-id="4031:1505">
              Harder Breadcrumbs
            </p>
            <p className="leading-[1.6] relative shrink-0 w-full" data-node-id="4031:1506">
              Medium Hard Breadcrumbs
            </p>
            <p className="leading-[1.6] relative shrink-0 w-full" data-node-id="4031:1507">
              Japanese Medium Breadcrumbs
            </p>
            <a className="block cursor-pointer leading-[0] relative shrink-0 w-full" data-node-id="4031:1508">
              <p className="leading-[1.6]">Japanese Style Breadcrumbs</p>
            </a>
          </div>
        </div>
        <div className="content-stretch flex flex-col gap-[20px] items-start pt-[50px] relative shrink-0 w-[272px]" data-node-id="93:80" data-name="contact">
          <p className="[word-break:break-word] font-['Big_Shoulders_Display:Bold'] font-bold leading-[1.25] relative shrink-0 text-[color:var(--text\/inverse,white)] text-[length:var(--font-size\/h5,22px)] whitespace-nowrap" data-node-id="93:81">
            Contacts
          </p>
          <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0 w-full" data-node-id="93:82" data-name="contact-items">
            <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full" data-node-id="95:57" data-name="contact-row-0">
              <div className="relative shrink-0 size-[16px]" data-node-id="95:58" data-name="icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.55] min-w-px not-italic relative text-[color:var(--text\/inverse,white)] text-[length:var(--font-size\/body-small,14px)]" data-node-id="93:83">
                110-120, Jalan Sungai Keramat 3, Taman Klang Utama, Batu 5, Off Jalan Kapar, 42100 Klang, Selangor Darul Ehsan, Malaysia.
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="95:60" data-name="contact-row-1">
              <div className="relative shrink-0 size-[16px]" data-node-id="95:61" data-name="icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon1} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.55] min-w-px not-italic relative text-[color:var(--text\/inverse,white)] text-[length:var(--font-size\/body-small,14px)]" data-node-id="93:84">
                today@today.com.my
              </p>
            </div>
            <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="95:63" data-name="contact-row-2">
              <div className="relative shrink-0 size-[16px]" data-node-id="95:64" data-name="icon">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgIcon2} />
              </div>
              <p className="[word-break:break-word] flex-[1_0_0] font-['Inter:Regular'] font-normal leading-[1.55] min-w-px not-italic relative text-[color:var(--text\/inverse,white)] text-[length:var(--font-size\/body-small,14px)]" data-node-id="93:85">
                +603-3291 4843
              </p>
            </div>
          </div>
        </div>
      </div>
      <div className="h-0 relative shrink-0 w-full" data-node-id="93:94" data-name="Line">
        <div className="absolute inset-[-1px_0_0_0]">
          <img alt="" className="block max-w-none size-full" src={imgLine} />
        </div>
      </div>
      <div className="content-stretch flex items-start justify-between pt-[16px] relative shrink-0 w-full" data-node-id="93:95" data-name="bottom-bar">
        <div className="[word-break:break-word] content-stretch flex flex-col font-['Inter:Regular'] font-normal gap-[8px] items-start not-italic relative shrink-0 text-[color:var(--text\/inverse,white)] w-[638px]" data-node-id="4011:1917">
          <p className="leading-[1.6] relative shrink-0 text-[length:var(--font-size\/body,16px)] w-full" data-node-id="93:96">
            Copyright © 2026 Today Ingredients Sdn. Bhd. (0180913K / 198901003606)
          </p>
          <p className="leading-[1.5] relative shrink-0 text-[length:var(--font-size\/caption,12px)] tracking-[0.1px] w-full" data-node-id="93:97">{`Disclaimer: Some images on this website are sourced from Freepik, Unsplash & Flaticon. We strive to adhere to mentioned resource's terms of use and provide proper attribution. If there are any concerns about the usage of these images, please contact us directly. We appreciate the contributions of mentioned resources.`}</p>
        </div>
        <div className="content-stretch flex gap-[8px] items-center relative shrink-0" data-node-id="4011:1868">
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[color:var(--text\/inverse,white)] text-[length:var(--font-size\/body,16px)] whitespace-nowrap" data-node-id="4011:1869">{`Terms & Conditions`}</p>
          <div className="flex h-[22px] items-center justify-center relative shrink-0 w-0" data-node-id="4011:1870">
            <div className="flex-none rotate-90">
              <div className="h-0 relative w-[22px]">
                <div className="absolute inset-[-1px_0_0_0]">
                  <img alt="" className="block max-w-none size-full" src={imgLine1} />
                </div>
              </div>
            </div>
          </div>
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.6] not-italic relative shrink-0 text-[color:var(--text\/inverse,white)] text-[length:var(--font-size\/body,16px)] whitespace-nowrap" data-node-id="4011:1871">
            Services
          </p>
        </div>
      </div>
    </div>
  );
}

/*
These styles are contained in the design: Typography/Body/Body Small: Font(family: "Inter", style: Regular, size: font-size/body-small, weight: 400, lineHeight: 1.5499999523162842, letterSpacing: 0), Colors/Primary/Yellow: #F2A901, Foundation /Orange/Light :hover: #FDF2D9, Typography/Heading/H5: Font(family: "Big Shoulders Display", style: Bold, size: font-size/h5, weight: 700, lineHeight: 1.25, letterSpacing: 0), Typography/Body/Body: Font(family: "Inter", style: Regular, size: font-size/body, weight: 400, lineHeight: 1.600000023841858, letterSpacing: 0), Typography/Body/Caption: Font(family: "Inter", style: Regular, size: font-size/caption, weight: 400, lineHeight: 1.5, letterSpacing: 0.10000000149011612), Foundation/Green/Dark :active: #002C07.
*/
