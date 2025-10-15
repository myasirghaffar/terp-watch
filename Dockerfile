FROM node:current-alpine3.19

# Set the working directory
WORKDIR /app

# Install dependencies (use package-lock.json for deterministic installs)
COPY package*.json ./
RUN npm install --legacy-peer-deps

# Copy the rest of the application files
COPY . .

# Expose the desired port
EXPOSE 3024

# Set the default command
CMD [ "npm", "run", "dev" ]

