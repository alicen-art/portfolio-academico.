
import { useState, useEffect } from "react";

export default function DimensoesTela() {
  const [largura, setLargura] = useState(window.innerWidth);
  const [altura, setAltura] = useState(window.innerHeight);

  useEffect(() => {
    function atualizar() {
      setLargura(window.innerWidth);
      setAltura(window.innerHeight);
    }

    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
  }, []);

  return (
    <div className="caixa">
      <h3>Dimensões da tela</h3>
      <p>Largura da tela: {largura}px</p>
      <p>Altura da tela: {altura}px</p>
    </div>
  );
}
