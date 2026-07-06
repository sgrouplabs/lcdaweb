# Use Node 20
FROM node:20-alpine AS runner

WORKDIR /app

# Copy package files first for caching
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the source code
COPY . .

# Build Next.js
RUN npm exec next build

# Expose port 3000
EXPOSE 3000

# Start Next.js
CMD ["npx", "next", "start", "-p", "3000", "-H", "0.0.0.0"]
