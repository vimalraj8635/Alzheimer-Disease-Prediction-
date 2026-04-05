FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5173

# Run the dev server and expose host so it can be accessed from outside the container
CMD ["npm", "run", "dev", "--", "--host"]
