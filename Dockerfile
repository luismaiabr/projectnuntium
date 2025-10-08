# --- Stage 1: Builder ---
# Use an alpine image as a temporary build environment
FROM node:18-alpine AS builder

# Install the build tools required by bcrypt
RUN apk add --no-cache python3 make g++

WORKDIR /usr/app
COPY package*.json ./

# This will now succeed because the build tools are present
RUN npm install

# Copy the rest of the source code
COPY . .

# Generate Prisma client (which includes the musl engine specified in schema.prisma)
RUN npx prisma generate

# --- Stage 2: Runner ---
# Start from a fresh, clean alpine image for the final product
FROM node:18-alpine

WORKDIR /usr/app

# Copy only the necessary files from the 'builder' stage
COPY --from=builder /usr/app/package*.json ./
COPY --from=builder /usr/app/node_modules ./node_modules
COPY --from=builder /usr/app .

EXPOSE 3000
EXPOSE 5555
# Start Prisma Studio in the background (&) and then execute the main app start command
# Note: Running 'npm install pino' here will cause it to run every time the container starts.
# --- Stage 1: Builder ---
FROM node:18-alpine AS builder
RUN apk add --no-cache python3 make g++
WORKDIR /usr/app
COPY package*.json ./
# This will now install pino and pino-pretty correctly
RUN npm install
COPY . .
RUN npx prisma generate

# --- Stage 2: Runner ---
FROM node:18-alpine
WORKDIR /usr/app
COPY --from=builder /usr/app/package*.json ./
COPY --from=builder /usr/app/node_modules ./node_modules
COPY --from=builder /usr/app .

EXPOSE 3000
EXPOSE 5555

# The CMD is now much cleaner, faster, and more reliable
# ... (rest of your Dockerfile)

# Install only the missing runtime dependency, then run the app
CMD ["sh", "-c", "npx prisma generate && until npx prisma migrate deploy; do echo 'Waiting for DB...'; sleep 2; done && npx prisma db seed && npx prisma studio --browser false --port 5555 & npm start"]