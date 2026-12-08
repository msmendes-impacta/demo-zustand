import { useRef } from 'react'

/**
 * Conta quantas vezes o componente que chama este hook foi renderizado.
 * Serve para visualizar quais componentes o Zustand de fato atualiza.
 *
 * Ler/escrever ref durante o render não é boa prática em código de produção;
 * aqui é proposital, apenas como ferramenta didática de observação.
 */
/* oxlint-disable react/refs */
export function useRenderCount() {
  const count = useRef(0)
  count.current += 1
  return count.current
}
/* oxlint-enable react/refs */
