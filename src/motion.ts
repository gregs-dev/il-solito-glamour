import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

// o GSAP é preparado uma vez aqui, e os componentes importam deste arquivo
gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

// só anima para quem não pediu "menos movimento" no aparelho
export const canMove = "(prefers-reduced-motion: no-preference)";

export { gsap, ScrollTrigger, SplitText, useGSAP };
