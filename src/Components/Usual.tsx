import logo from "../assets/Logo.png";
import { type MenuItem } from "../menu";
import { countOrders, findUsual } from "../usual";
import { canMove, gsap, useGSAP } from "../motion";
import { useVisible } from "../useVisible";
import { Title } from "./Title";
import "./Usual.css";
import { Link } from "react-router";

type UsualProps = {
  cart: string[];
  pastOrder: string[];
  onEdit: (name: string) => void;
  onOrder: (name: string) => void;
  user: string;
  menu: MenuItem[];
};

export function Usual({
  cart,
  onEdit,
  pastOrder,
  onOrder,
  user,
  menu,
}: UsualProps) {
  const { ref, visible } = useVisible<HTMLElement>();
  // a comanda chega torta e se endireita com o scroll
  useGSAP(
    () => {
      gsap.matchMedia(ref).add(canMove, () => {
        gsap.from(".usual-shadow", {
          y: 140,
          rotation: 10,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "top 20%",
            scrub: 0.6,
          },
        });
      });
    },
    { scope: ref },
  );

  const usual = findUsual(pastOrder);
  const times = countOrders(pastOrder)[usual];
  const dish = menu.find((item) => item.name === usual);

  return (
    <section
      ref={ref}
      id="theusual"
      className={visible ? "usual visible" : "usual"}
    >
      <div className="usual-text">
        <Title text="Next time, just ask for the usual" />
        <p className="reveal">
          We remember what you order most. You check it, confirm it, and the
          kitchen gets started.
        </p>
      </div>

      <div className="usual-shadow">
        <div className="usual-ticket">
          {user === "" ? (
            <div className="ticket-guest">
              <img src={logo} alt="" />
              <h3>What is your usual?</h3>
              <p>Sign in and we will remember the dish you order most.</p>
              <Link to="/sign-in" className="cta">
                Sign in
              </Link>
            </div>
          ) : pastOrder.length === 0 ? (
            <div className="ticket-guest">
              <img src={logo} alt="" />
              <h3>Nice to meet you, {user}</h3>
              <p>Order your first dish and it will show up here.</p>
              <Link to="/#menu" className="cta">
                See the menu
              </Link>
            </div>
          ) : (
            <>
              <header className="ticket-head">
                <img src={logo} alt="" />
                <h3>Good to see you again, {user}</h3>
              </header>

              <div className="ticket-item">
                <p className="ticket-dish">{usual}</p>
                <p className="ticket-price">R$ {dish?.price}</p>
                <p className="ticket-note">{dish?.description}</p>
              </div>

              <dl className="ticket-info">
                <dt>Times ordered</dt>
                <dd>{times}</dd>
                <dt>Total</dt>
                <dd>R$ {dish?.price}</dd>
              </dl>

              <div className="ticket-actions">
                <button
                  type="button"
                  className="ticket-edit"
                  onClick={() => onEdit(usual)}
                >
                  {cart.includes(usual) ? "Remove" : "Add"}
                </button>
                <button
                  type="button"
                  className="cta"
                  onClick={() => onOrder(usual)}
                >
                  Order the usual
                </button>
              </div>
              <p className="ticket-hint">
                You review everything before it is sent.
              </p>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
