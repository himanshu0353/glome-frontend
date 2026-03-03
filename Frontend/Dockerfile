# Build Stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy source code
COPY . .

# Build the app
RUN npm run build

# Production Stage
FROM node:20-alpine

WORKDIR /app

# Install simple-server or use Nginx
# For simplicity in this dev-focused setup, we'll use 'serve'
RUN npm install -g serve

# Copy built assets from builder stage
COPY --from=builder /app/dist ./dist

# Expose the port Vite typically uses in build mode
EXPOSE 3000

# Start 'serve'
CMD ["serve", "-s", "dist", "-l", "3000"]
