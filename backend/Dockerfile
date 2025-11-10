# Tell Docker to start from an official Node.js image
FROM node:18

# Inside the container, we will work inside /app folder
WORKDIR /app

# Copy package.json and package-lock.json first (for faster caching)
COPY package*.json ./

# Install Node dependencies inside the container
RUN npm install

# Copy the rest of your backend files into the container
COPY . .

# Expose port 4000 (so you can reach it from your computer)
EXPOSE 4000

# Default command to run when the container starts
CMD ["node", "src/server.js"]
