# projectnuntium
Como desligar:
sudo docker-compose down
Como ligar:
sudo docker-compose up --build -d
Prisma studio ficará disponível em após alguns segundos (demora um pouco até carregar).
http://localhost:5555/

Alternativa
BUILD
sudo docker build -t projectnuntium:latest .

RUN
sudo docker run -d -p 3000:3000 -p 5555:5555 --name projectnuntium-instance projectnuntium:latest