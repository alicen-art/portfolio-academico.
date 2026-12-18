
import { useState, useEffect } from "react";

const MEU_NOME = "Alice Moreira";

export default function NomeComDelay() {
  const [nome, setNome] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => setNome(MEU_NOME), 3000);
    return () => clearTimeout(timer);
  }, []);

  return <p>{nome ? `Meu nome é: ${nome}` : "Aguardando 3 segundos..."}</p>;
}
