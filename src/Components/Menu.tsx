import { categories, type MenuItem } from "../menu";
import "./Menu.css";
import { useState, type CSSProperties } from "react";
import { useVisible } from "../useVisible";
import { Title } from "./Title";

const filters = ["All", ...categories];
type MenuProps = {
  onAdd: (name: string) => void;
  menu: MenuItem[];
  failed: boolean;
  onRetry: () => void;
};

export function Menu({ onAdd, menu, failed, onRetry }: MenuProps) {
  const { ref, visible: onScreen } = useVisible<HTMLElement>();
  const [filter, setFilter] = useState("All");
  const visible = categories.filter(
    (category) => filter === "All" || filter === category,
  );
  return (
    <section
      ref={ref}
      id="menu"
      className={onScreen ? "menu visible" : "menu"}
    >
      <div className="menu-top">
        <Title text="Menu" />
        <div className="menu-filters reveal">
          {filters.map((name) => (
            <button
              key={name}
              type="button"
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      {failed && (
        <div className="menu-failed" role="alert">
          <p>We could not load the dishes. Please try again.</p>
          <button type="button" onClick={onRetry}>
            Try again
          </button>
        </div>
      )}

      {menu.length === 0 && !failed && (
        <p className="menu-loading" role="status">
          Waking up the kitchen. The first visit can take a minute.
        </p>
      )}

      {/* sem pratos, os títulos das categorias também não aparecem */}
      <div className="menu-groups" hidden={menu.length === 0}>
        {visible.map((category, index) => (
          <div
            key={category}
            className="reveal"
            style={{ "--i": index + 1 } as CSSProperties}
          >
            <h3>{category}</h3>
            <ul>
              {menu
                .filter((item) => item.category === category)
                .map((item) => (
                  <li key={item.name}>
                    <div>
                      <p className="menu-name">{item.name}</p>
                      <p className="menu-note">{item.description}</p>
                    </div>
                    <p className="menu-price">R$ {item.price}</p>
                    <button
                      type="button"
                      className="menu-add"
                      aria-label={`Add ${item.name}`}
                      onClick={() => onAdd(item.name)}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
