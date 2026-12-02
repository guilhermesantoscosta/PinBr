# PinBr

Um pinball de quintal brasileiro feito em HTML5 + Canvas puro. Filtros de barro, copos americanos, bambu, chinelo havaiana, caramelo e portão de ferro — tudo num só jogo de navegador, sem build, sem dependências.

![status](https://img.shields.io/badge/status-jogável-3ddc84)
![license](https://img.shields.io/badge/license-MIT-ffd23f)
![deps](https://img.shields.io/badge/dependências-0-b5472f)
![size](https://img.shields.io/badge/tamanho-~25_KB-blue)

## Jogue agora

**[SEU_USER.github.io/pinbr](https://guilhermesantoscosta.github.io/PinBr/)**

> Substitua `SEU_USER` pelo seu usuário do GitHub.

## Sobre

PinBr é um tributo ao quintal brasileiro: aquela varanda com chão de caquinho vermelho, bambu crescendo no canto, chinelo largado, e o cachorro caramelo latindo pro visitante. O objetivo é simples — manter a bolinha viva o máximo possível, acertando tudo que encontra pela frente.

### Mecânicas

- **Portões de ferro** (flippers): segure ◀ / ▶ ou os botões na tela
- **Lançador com força variável**: segure o botão central, solte para lançar
- **Obstáculos temáticos**:
  - Filtros de barro (+100)
  - Copos americanos (+50)
  - Baldes (+75)
  - Bambu (+80) — balançam com o impacto
  - Chinelo (+120) — bounce alto
  - Tocos (+30)
  - Caramelo (+500, +2000 a cada 5 acertos)
- **Pads de impulso** (setas no chão)
- **Luzes do quintal**: acenda as 4 para +1000
- **Bandeirinhas juninas** no topo

## Controles

| Ação | Teclado | Toque |
|---|---|---|
| Portão esquerdo | `←` `A` `Z` | botão ◀ Portão |
| Portão direito | `→` `D` `L` `M` `/` | botão Portão ▶ |
| Carregar lançamento | `Espaço` (segurar) | botão Lançar (segurar) |
| Lançar | `Espaço` (soltar) | Lançar (soltar) |
| Reiniciar | `Enter` | botão Jogar |

## Rodar localmente

Por ser HTML puro, basta abrir o arquivo:

```bash
# opção 1: abrir direto
open index.html      # macOS
xdg-open index.html  # Linux
start index.html     # Windows

# opção 2: servidor local (recomendado para testar em celular)
python3 -m http.server 8000
# depois acesse http://localhost:8000
