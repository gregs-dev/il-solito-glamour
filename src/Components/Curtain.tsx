import { useRef } from "react";
import type { Location } from "react-router";
import logo from "../assets/Logo.png";
import { canMove, gsap, useGSAP } from "../motion";
import "./Curtain.css";

type CurtainProps = {
  location: Location;
  onCovered: (location: Location) => void;
};

// a cada troca de endereço: fecha a cortina, troca a página e abre de novo
export function Curtain({ location, onCovered }: CurtainProps) {
  const ref = useRef<HTMLDivElement>(null);
  const lastKey = useRef(location.key);
  const timeline = useRef<gsap.core.Timeline>(null);

  useGSAP(
    () => {
      if (lastKey.current === location.key) return;
      lastKey.current = location.key;

      if (!window.matchMedia(canMove).matches) {
        onCovered(location);
        return;
      }

      // outro clique no meio do caminho: vale só o último
      timeline.current?.kill();
      timeline.current = gsap
        .timeline({ defaults: { duration: 0.4, ease: "power3.inOut" } })
        .set(".curtain-stripe", { transformOrigin: "bottom" })
        .to(".curtain-stripe", { scaleY: 1, stagger: 0.06 })
        .to(".curtain-logo", { scale: 1, rotation: 180, ease: "back.out" }, 0.2)
        .call(() => onCovered(location))
        .set(".curtain-stripe", { transformOrigin: "top" })
        .to(".curtain-logo", { scale: 0, rotation: 360 }, "+=0.1")
        .to(".curtain-stripe", { scaleY: 0, stagger: 0.06 }, "<0.1")
        .set(".curtain-logo", { rotation: 0 });
    },
    { scope: ref, dependencies: [location] },
  );

  return (
    <div ref={ref} className="curtain" aria-hidden="true">
      <span className="curtain-stripe" />
      <span className="curtain-stripe" />
      <span className="curtain-stripe" />
      <img src={logo} alt="" className="curtain-logo" />
    </div>
  );
}
