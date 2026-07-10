# Stage 1: Build the React Feedback Form
FROM node:20-alpine AS react-builder
WORKDIR /app/react
COPY "React customer-feedback-form/package*.json" ./
RUN npm ci
COPY "React customer-feedback-form/" ./
# Set homepage to relative so paths work from any sub-directory
RUN npm pkg set homepage="./"
RUN npm run build

# Stage 2: Run the Express server
FROM node:20-alpine
WORKDIR /app
COPY "Express customer-form/package*.json" ./
RUN npm ci
COPY "Express customer-form/" ./
# Copy React build to public/feedback
COPY --from=react-builder /app/react/build ./public/feedback

ENV PORT=5000
EXPOSE 5000
CMD ["node", "server.js"]
