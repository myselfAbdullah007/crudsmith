import { Schema } from '../types.js';

export function generateRoutes(schema: Schema): string {
  const modelName = schema.name;

  return `import { Router } from "express";
import { 
  create${modelName}, 
  get${modelName}s, 
  get${modelName}ById, 
  update${modelName}, 
  delete${modelName} 
} from "../controllers/${modelName}.controller.js";

const router = Router();

// Create a new ${modelName.toLowerCase()}
router.post("/", create${modelName});

// Get all ${modelName.toLowerCase()}s
router.get("/", get${modelName}s);

// Get ${modelName.toLowerCase()} by ID
router.get("/:id", get${modelName}ById);

// Update ${modelName.toLowerCase()} by ID
router.put("/:id", update${modelName});

// Delete ${modelName.toLowerCase()} by ID
router.delete("/:id", delete${modelName});

export default router;
`;
} 