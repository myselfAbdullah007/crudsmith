import { Schema } from '../types.js';

export function generateReadme(schema: Schema): string {
  const modelName = schema.name;
  const modelNameLower = modelName.toLowerCase();

  return `# ${modelName} API

A complete REST API for ${modelName} management, generated with smart-crud-generator.

## Features

- 🚀 **Express.js Server** with TypeScript support
- 🗄️ **MongoDB Integration** with Mongoose ODM
- 🔒 **CORS Support** for cross-origin requests
- 📝 **Environment Configuration** with dotenv
- 🛡️ **Error Handling** and validation
- 🔍 **Health Check** endpoint
- 📊 **RESTful API** with full CRUD operations

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or Atlas)

### Installation

1. Install dependencies:
\`\`\`bash
npm install
\`\`\`

2. Set up environment variables:
\`\`\`bash
cp .env.example .env
# Edit .env with your MongoDB connection string
\`\`\`

3. Start the server:
\`\`\`bash
# Development mode
npm run dev

# Production mode
npm start
\`\`\`

## API Endpoints

### Health Check
- **GET** \`/health\` - Server health status

### ${modelName} Management
- **POST** \`/api/${modelNameLower}s\` - Create a new ${modelName.toLowerCase()}
- **GET** \`/api/${modelNameLower}s\` - Get all ${modelName.toLowerCase()}s
- **GET** \`/api/${modelNameLower}s/:id\` - Get ${modelName.toLowerCase()} by ID
- **PUT** \`/api/${modelNameLower}s/:id\` - Update ${modelName.toLowerCase()} by ID
- **DELETE** \`/api/${modelNameLower}s/:id\` - Delete ${modelName.toLowerCase()} by ID

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| \`PORT\` | Server port | \`3000\` |
| \`MONGODB_URI\` | MongoDB connection string | \`mongodb://localhost:27017/${modelNameLower}-db\` |
| \`NODE_ENV\` | Environment mode | \`development\` |

## Project Structure

\`\`\`
generated/
├── models/
│   └── ${modelName}.model.ts      # Mongoose model and TypeScript interface
├── controllers/
│   └── ${modelName}.controller.ts # Express controller with CRUD operations
├── routes/
│   └── ${modelName}.routes.ts     # Express routes configuration
├── server.ts                      # Main server file
├── package.json                   # Project dependencies
├── .env                          # Environment variables
└── README.md                     # This file
\`\`\`

## Development

### Available Scripts

- \`npm start\` - Start the production server
- \`npm run dev\` - Start the development server with nodemon
- \`npm run build\` - Build TypeScript files
- \`npm test\` - Run tests (not configured)

### MongoDB Setup

#### Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. The server will automatically create the database

#### MongoDB Atlas
1. Create a MongoDB Atlas account
2. Create a cluster
3. Get your connection string
4. Update \`MONGODB_URI\` in your \`.env\` file

## Example Usage

### Create a ${modelName.toLowerCase()}
\`\`\`bash
curl -X POST http://localhost:3000/api/${modelNameLower}s \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Example ${modelName}",
    "email": "example@email.com"
  }'
\`\`\`

### Get all ${modelName.toLowerCase()}s
\`\`\`bash
curl http://localhost:3000/api/${modelNameLower}s
\`\`\`

### Get ${modelName.toLowerCase()} by ID
\`\`\`bash
curl http://localhost:3000/api/${modelNameLower}s/[ID]
\`\`\`

### Update ${modelName.toLowerCase()}
\`\`\`bash
curl -X PUT http://localhost:3000/api/${modelNameLower}s/[ID] \\
  -H "Content-Type: application/json" \\
  -d '{
    "name": "Updated ${modelName}"
  }'
\`\`\`

### Delete ${modelName.toLowerCase()}
\`\`\`bash
curl -X DELETE http://localhost:3000/api/${modelNameLower}s/[ID]
\`\`\`

## Error Handling

The API includes comprehensive error handling:

- **400 Bad Request** - Invalid input data
- **404 Not Found** - Resource not found
- **500 Internal Server Error** - Server errors

All errors return a JSON response with a message and optional error details.

## License

MIT
`;
} 