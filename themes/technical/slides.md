---
apresentacao: "Tema Technical"
etiqueta: "Exemplo"
tema: "technical"
---

---
layout: "capa"
titulo: "Deploy com Docker Swarm"
apoio: "Do compose ao serviço no ar."
modulo: "devops / aula 04"
fala: "Layout capa. Primeiro slide."
---

---
layout: "topico"
parte: "Stack"
titulo: "O arquivo da stack"
apoio: "Serviços, redes e volumes em um arquivo só."
fala: "Layout topico. Começo de cada assunto."
---

---
layout: "codigo"
titulo: "Um serviço com réplicas"
linguagem: "yaml"
codigo: |
  services:
    web:
      image: nginx:1.27
      deploy:
        replicas: 3
notas:
  - "image fixa a versão"
  - "replicas define as cópias"
fala: "Layout codigo. Explicar um trecho de código."
---

---
layout: "terminal"
titulo: "Subindo a stack"
linhas:
  - "$ docker stack deploy -c stack.yaml app"
  - "Creating service app_web"
  - "$ docker service ls"
fala: "Layout terminal. Mostrar comandos e a saída deles."
---

---
layout: "passos"
titulo: "Faça agora"
itens:
  - "Crie o arquivo stack.yaml"
  - "Rode o deploy"
  - "Confira os serviços"
fala: "Layout passos. Roteiro para a turma executar."
---

---
layout: "antes-depois"
titulo: "Fixe a versão da imagem"
antes: "image: nginx:latest"
depois: "image: nginx:1.27"
fala: "Layout antes-depois. Comparar uma versão com a outra."
---

---
layout: "diagrama"
titulo: "A rede do cluster"
imagem: "exemplo.svg"
legenda: "Três nós gerentes e dois de trabalho."
fala: "Layout diagrama. Arquitetura, fluxo ou captura de tela."
---

---
layout: "resumo"
titulo: "O que fica desta aula"
itens:
  - "Versão fixa na imagem"
  - "Réplicas no deploy"
  - "Stack em um arquivo"
fala: "Layout resumo. Fechar um assunto."
---

---
layout: "fim"
titulo: "Na próxima aula, o Traefik"
apoio: "Traga a stack de hoje rodando."
link: "promovaweb.com/docs"
fala: "Layout fim. Último slide."
---
