# Yo! — Aprenda japonês jogando

**Yo!** é um jogo educacional desenvolvido com React para auxiliar na memorização e no reconhecimento dos silabários japoneses Hiragana e Katakana.

O projeto foi idealizado durante o primeiro semestre de um curso de japonês, como uma ferramenta complementar de estudos. A proposta combina exercícios de associação entre caracteres e suas pronúncias com mecânicas de jogos, oferecendo uma maneira interativa de praticar e fixar o conteúdo.

A aplicação foi utilizada por mim e por colegas de turma durante os estudos e permanece disponível para acesso gratuito pelo navegador.

**🎮 [Jogar Yo!](https://yo-dun.vercel.app)**

## Funcionalidades

- **Hiragana e Katakana:** modalidades independentes para praticar os dois silabários japoneses.
- **Perguntas aleatórias:** apresentação de caracteres com alternativas de resposta para identificar a pronúncia correta.
- **Desafios cronometrados:** sessões com limites de tempo específicos para cada nível de treinamento.
- **Pontuação e progresso:** acompanhamento dos acertos ao longo da partida.
- **Sistema de acertos consecutivos:** respostas incorretas reiniciam a pontuação e o conjunto de perguntas, incentivando a precisão dentro do tempo disponível.
- **Feedback interativo:** efeitos sonoros, animações e reações visuais conforme o desempenho do jogador.
- **Reinício de partidas:** possibilidade de repetir os desafios e continuar praticando.

### Níveis de treinamento

Cada silabário possui três níveis de treinamento, com diferentes conjuntos de caracteres e limites de tempo.

| Nível | Caracteres | Tempo limite |
| :--- | :---: | :---: |
| Básico | 46 | 60 segundos |
| Tenten e Maru (Dakuten e Handakuten) | 25 | 35 segundos |
| Yōon | 33 | 45 segundos |

Os limites são aplicados igualmente às modalidades de Hiragana e Katakana. O jogador deve reconhecer corretamente todos os caracteres do nível antes que o tempo se esgote.

## Tecnologias

A aplicação foi desenvolvida utilizando **React**, **JavaScript**, **Vite**, **HTML5** e **CSS3**, com apoio de React Router, Bootstrap e AOS (Animate On Scroll).

O projeto utiliza componentes reutilizáveis e hooks do React para gerenciar as sessões, a pontuação, a navegação e os recursos de áudio.

## Como executar

O Yo! pode ser acessado diretamente pelo navegador, sem necessidade de instalação:

**https://yo-dun.vercel.app**

Para executar localmente, é necessário ter o Node.js instalado.

**1. Clone o repositório:**

```bash
git clone https://github.com/Beyaexe/Yo-.git
cd Yo-
```

**2. Instale as dependências:**

```bash
npm ci
```

**3. Inicie o ambiente de desenvolvimento:**

```bash
npm run dev
```

Acesse o endereço local informado pelo Vite no terminal.

## Sobre o desenvolvimento

O Yo! surgiu da necessidade de praticar os silabários japoneses de maneira mais dinâmica durante o processo de aprendizagem.

O desenvolvimento envolveu a construção de uma interface interativa, implementação de mecânicas de perguntas e respostas, gerenciamento de estado, temporizadores, reprodução de áudio e organização de diferentes conjuntos de caracteres.

O resultado é uma aplicação web educacional que une um interesse pessoal pelo idioma japonês à prática de desenvolvimento front-end.
