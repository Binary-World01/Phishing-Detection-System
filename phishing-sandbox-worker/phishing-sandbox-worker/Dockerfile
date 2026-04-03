# Use the official Playwright image which includes Node.js and browser binaries
FROM mcr.microsoft.com/playwright:v1.50.1-noble

# Define the working directory inside the container
WORKDIR /app

# Switch back to root temporarily to set up our application files
USER root

# Copy package descriptors first to leverage Docker layer caching
COPY package.json package-lock.json* ./

# Install dependencies
RUN npm install

# Copy application source code
COPY . .

# The Playwright base image comes with a built-in user 'pwuser' for running browsers safely.
# Give ownership of our working directory to pwuser.
RUN chown -R pwuser:pwuser /app

# Make the entrypoint script executable
# (assuming we'll write entrypoint.sh next)
RUN chmod +x ./entrypoint.sh

# Switch to the non-root user
USER pwuser

# The entrypoint will wrap our worker startup
ENTRYPOINT ["./entrypoint.sh"]
