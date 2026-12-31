import { useRef } from "react";
import { canMove, gsap, SplitText, useGSAP } from "../motion";

type TitleProps = {
  text: string;
  as?: "h1" | "h2";
};

// um título que entra letra por letra quando aparece na tela
export function Title({ text, as: Tag = "h2" }: TitleProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(() => {
    gsap.matchMedia().add(canMove, () => {
      const split = SplitText.create(ref.current, { type: "words,chars" });

      gsap.from(split.chars, {
        yPercent: 80,
        rotation: 12,
        opacity: 0,
        duration: 0.7,
        ease: "back.out(1.7)",
        stagger: 0.025,
        scrollTrigger: { trigger: ref.current, start: "top 85%" },
      });

      return () => split.revert();
    });
  });

  return <Tag ref={ref}>{text}</Tag>;
}
