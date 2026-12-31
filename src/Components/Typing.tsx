import { useEffect, useState } from "react";
import { canMove } from "../motion";

type TypingProps = {
  text: string;
  onDone: () => void;
};

// mostra o texto letra por letra, como se alguém estivesse digitando
export function Typing({ text, onDone }: TypingProps) {
  const letters = [...text];
  const [typed, setTyped] = useState(() =>
    window.matchMedia(canMove).matches ? 0 : letters.length,
  );
  const done = typed >= letters.length;

  useEffect(() => {
    if (done) {
      onDone();
      return;
    }
    const timer = setTimeout(() => setTyped(typed + 1), 25);
    return () => clearTimeout(timer);
  }, [typed, done, onDone]);

  return (
    <>
      {/* o leitor de tela recebe a frase inteira, de uma vez */}
      <span className="typing-full">{text}</span>
      <span aria-hidden="true">
        {letters.slice(0, typed).join("")}
        {/* o resto fica invisível, para a caixa já nascer do tamanho certo */}
        <span className={done ? "" : "typing-rest"}>
          {letters.slice(typed).join("")}
        </span>
      </span>
    </>
  );
}
