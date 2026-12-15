FROM node:24-alpine
WORKDIR /app
COPY package.json server.js ./
COPY track.html tracking-details.html admin.html admin2.html ./
COPY support-chat.js chat-attachments.js shipment-editor.js ./
USER node
ENV NODE_ENV=production
ENV PORT=3000
EXPOSE 3000
CMD ["node", "server.js"]
