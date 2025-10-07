# projectnuntium
Construir imagem: 
docker-compose up --build -d

sudo docker run -d --name projectnuntium -e POSTGRES_PASSWORD=NUNTIUM -p 5432:5432 postgres:14-alpine