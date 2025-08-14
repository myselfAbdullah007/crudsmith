import { Schema } from '../types.js';

export function generatePackageJson(schema: Schema): string {
  const modelName = schema.name;

  return `{
  "name": "${modelName.toLowerCase()}-api",
  "version": "1.0.0",
  "description": "Generated API for ${modelName} model",
  "main": "server.js",
  "type": "module",
  "scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js",
    "build": "tsc",
    "test": "echo \\"Error: no test specified\\" && exit 1"
  },
  "keywords": [
    "api",
    "express",
    "mongoose",
    "typescript",
    "${modelName.toLowerCase()}"
  ],
  "author": "",
  "license": "MIT",
  "dependencies": {
    "express": "^4.18.2",
    "mongoose": "^8.0.0",
    "cors": "^2.8.5",
    "dotenv": "^16.3.1"
  },
  "devDependencies": {
    "@types/express": "^4.17.21",
    "@types/cors": "^2.8.17",
    "@types/node": "^20.10.0",
    "nodemon": "^3.0.2",
    "typescript": "^5.3.0"
  }
}`;
} 