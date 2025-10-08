# Guia de Configuração do Ambiente

Este guia descreve os passos necessários para configurar e executar a aplicação em seu ambiente de desenvolvimento local.

## 1\. Pré-requisitos

Antes de começar, você precisará instalar as seguintes ferramentas em sua máquina.

### Docker

**Para que serve?**

O Docker é uma plataforma de containerização que permite empacotar uma aplicação com todas as suas dependências (como bibliotecas, frameworks e banco de dados) em uma unidade padronizada chamada contêiner. Isso garante que a aplicação funcione de maneira consistente em qualquer ambiente, seja no seu computador, no de outro desenvolvedor ou em um servidor de produção.

**Instalação:**

Instale o Docker Desktop seguindo o guia oficial para o seu sistema operacional:

  * **Windows:** [Instalar Docker Desktop no Windows](https://docs.docker.com/desktop/install/windows-install/)
  * **macOS:** [Instalar Docker Desktop no Mac](https://docs.docker.com/desktop/install/mac-install/)
  * **Linux:** [Instalar Docker Engine no Linux](https://docs.docker.com/engine/install/) (Escolha a sua distribuição)

### Postman

**Para que serve?**

O Postman é um cliente de API que permite enviar requisições para os endpoints da nossa aplicação, visualizar as respostas e testar as funcionalidades de forma interativa. É uma ferramenta essencial para o desenvolvimento e depuração de APIs.

**Importante:** Para interagir com a aplicação rodando localmente (`localhost`), é necessário utilizar a versão desktop do Postman. A versão web não funcionará devido a restrições de segurança dos navegadores.

**Instalação:**

Baixe e instale a versão mais recente do Postman Desktop em sua máquina:

  * **Download:** [Baixar o Postman](https://www.postman.com/downloads/)

## 2\. Executando a Aplicação

Com o Docker em execução, navegue até o diretório raiz do projeto no seu terminal e execute o seguinte comando para construir e iniciar os contêineres:

```bash
docker-compose up --build -d
```

  * **Nota para usuários Linux:** Talvez seja necessário executar o comando com `sudo`: `sudo docker-compose up --build -d`.

Este comando irá baixar as imagens necessárias, construir os contêineres do projeto e executá-los em segundo plano (`-d`).

## 3\. Acessando os Serviços

Após alguns segundos, os serviços estarão disponíveis.

### Prisma Studio

**O que é?**

O Prisma Studio é uma interface gráfica de usuário que é iniciada automaticamente com o nosso banco de dados. Ele permite que você visualize, edite e gerencie os dados diretamente no navegador, facilitando a verificação e a manipulação das informações.

Após a execução do `docker-compose`, o Prisma Studio estará disponível no seguinte endereço:

  * **URL:** [http://localhost:5555](https://www.google.com/search?q=http://localhost:5555)

### Interagindo com a API

Para testar os endpoints da aplicação, você deve usar o Postman. Importe a coleção de requisições a seguir para ter acesso a todos os endpoints já configurados:

  * **Link da Coleção:** [https://winter-sunset-774989.postman.co/workspace/My-Workspace\~7be2c5df-2927-4721-8a01-7b5024c15e48/collection/36893995-c3686738-ab87-4594-8ad6-f17e4120df4e?action=share\&creator=36893995](https://winter-sunset-774989.postman.co/workspace/My-Workspace~7be2c5df-2927-4721-8a01-7b5024c15e48/collection/36893995-c3686738-ab87-4594-8ad6-f17e4120df4e?action=share&creator=36893995)

Abra o Postman, clique em "Import" e cole o link acima para começar.
