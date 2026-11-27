# Figma annotations — Today Ingredients

Source: Dev Mode annotations (`data-annotations`) on layers of the built pages and shared components in Figma file `CbkGfN36fc65J7AP7kwVAk`, page "V1 - New". Draft frames, the `dump` page and hidden layers are out of scope.

Status values: `implemented`, `partial`, `not implemented` (with reason), `pending` (not yet built).

| # | Page | Section | Node id | Layer | Annotation (verbatim) | Status | Notes |
|---|---|---|---|---|---|---|---|
| 1 | Homepage | Hero | 4102:2061 | Badge "Trusted Breadcrumb Specialist" | make this appear fade in slightly delayed | implemented | Badge fades in 600 ms after load (`data-reveal="fade"`). |
| 2 | Homepage | Hero | 2019:746 | H1 "Malaysia’s First Breadcrumbs Manufacturer Since 1989" | apply this animation: https://reactbits.dev/text-animations/fold-text | implemented | Re-created in plain JS/CSS (`src/scripts/fold-text.ts`): each letter unfolds from rotateX(-90deg), staggered 28 ms. Not the reactbits React component; see mismatches. |
| 3 | Homepage | Hero | 2019:749 | Button row (View Products / OEM Service) | button appear one by one | implemented | Buttons fade in one after another (250 ms apart) after the title. |
| 4 | Homepage | About us | 4035:1786 | Section background | for all text and titles make them appear slide in one by one; make these images slide in | implemented | Badge and title slide in from the left one by one; body text and button slide in from the right; both photos slide in from the left. |
| 5 | Homepage | Why Choose Us | 4065:2055 | Food image cluster in green "Full range of breadcrumb styles" card | make the images inside here have circular animation | implemented | Each food object rotates continuously around its own centre (24–30 s per turn, alternating direction). |
| 6 | Homepage | Testimonials | 4007:619 | Testimonial card | autoplay the testimonials slider | implemented | Slider autoplays every 6 s (pauses on hover/focus). Only one testimonial exists in the design, so autoplay has nothing to rotate until more are added. |
| 7 | Homepage | Testimonials | 4131:2997 | Breadcrumbs image, right | make it slide in from right as user scroll | implemented | Offset tied to scroll position: slides in from the right as the section scrolls into view. |
| 8 | Homepage | Testimonials | 4131:3011 | Breadcrumbs image, left | make it slide in from left as user scroll | implemented | Offset tied to scroll position: slides in from the left as the section scrolls into view. |
| 9 | Shared | Enquiry form (step 2) | 4172:2435 | "Enquiry Type" field | I people click "Product Enquiry" the Interested product list will appear. They can select multiple products. If click "Export / Distribution", text field "Destination Address" will appear. If click "OEM/ Custom Formulation" and "General Enquiry" will just display the message field | implemented | Product Enquiry (default) shows Interested Products (multi-select); Export / Distribution shows Destination Address; the other two show only the message field. |
| 10 | About Us | Who We Are | 4133:3033 | Rotated brown sugar pile | make it slide in from right as user scroll | implemented | Offset tied to scroll position: the pile slides in from the right as the section scrolls into view. |
| 11 | About Us | Vision & Mission | 4014:871 | Vision/Mission cards row | make the boxes slide in one by one. when hover image will zoom a bit | implemented | Cards fade/slide up one after another (200 ms apart); card photo scales to 106% on hover. |
| 12 | About Us | Recognition | 4014:952 | Halal / ISO cards row | make the boxes slide in one by one | implemented | Cards fade/slide up one after another (200 ms apart). |
| 13 | Product detail | Detail showcase | 4015:1525 | "Contact Us" button | Link button to contact form below | implemented | Links to `#enquiry`; smooth-scrolls to the form on the same page and focuses its first field. |
| 14 | OEM | Texture Scale | 4089:1955 | Filter tab row | Scroll Tabs for mobile View | implemented | Below 1024px the tab row scrolls sideways (no wrapping, hidden scrollbar). |
