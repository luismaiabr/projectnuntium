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


# --- Stage 2: Runner ---
# Start from a fresh, clean alpine image for the final product
FROM node:18-alpine

WORKDIR /usr/app

# Copy only the necessary files from the 'builder' stage
COPY --from=builder /usr/app/package*.json ./
COPY --from=builder /usr/app/node_modules ./node_modules
COPY --from=builder /usr/app .

EXPOSE 3000
CMD ["sh", "-c", "npx prisma generate && until npx prisma migrate deploy; do echo 'Waiting for DB...'; sleep 2; done && npx prisma db seed && npx prisma studio & exec npm start"]