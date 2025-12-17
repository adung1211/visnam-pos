# /PosFrontend/Dockerfile

FROM node:22-alpine

WORKDIR /app

# Copy package.json and install dependencies
COPY package.json package-lock.json ./
RUN npm install

# Copy the rest of the app
COPY . .

# Expose the Vite port
EXPOSE 5173

# Start the app with --host so it is accessible outside the container
CMD ["npm", "run", "dev", "--", "--host"]