import { Schema } from '../types.js';

export function generateEnv(schema: Schema): string {
  const modelName = schema.name;

  return `# Server Configuration
PORT=3000
NODE_ENV=development

# MongoDB Configuration
MONGODB_URI=mongodb://localhost:27017/${modelName.toLowerCase()}-db

# Optional: MongoDB Atlas (uncomment and replace with your connection string)
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/${modelName.toLowerCase()}-db?retryWrites=true&w=majority

# CORS Configuration (optional)
# CORS_ORIGIN=http://localhost:3000

# Logging (optional)
# LOG_LEVEL=info
`;
} 