import { Schema } from '../types.js';

export function generateController(schema: Schema): string {
  const modelName = schema.name;
  const interfaceName = `I${modelName}`;
  const modelVarName = modelName.charAt(0).toLowerCase() + modelName.slice(1);

  return `import { Request, Response } from "express";
import ${modelName}, { ${interfaceName} } from "../models/${modelName}.model.js";

// Create a new ${modelName.toLowerCase()}
export const create${modelName} = async (req: Request, res: Response) => {
  try {
    const ${modelVarName} = new ${modelName}(req.body);
    const saved${modelName} = await ${modelVarName}.save();
    res.status(201).json(saved${modelName});
  } catch (error) {
    res.status(400).json({ 
      message: "Failed to create ${modelName.toLowerCase()}", 
      error: error instanceof Error ? error.message : "Unknown error" 
    });
  }
};

// Get all ${modelName.toLowerCase()}s
export const get${modelName}s = async (req: Request, res: Response) => {
  try {
    const ${modelVarName}s = await ${modelName}.find();
    res.status(200).json(${modelVarName}s);
  } catch (error) {
    res.status(500).json({ 
      message: "Failed to fetch ${modelName.toLowerCase()}s", 
      error: error instanceof Error ? error.message : "Unknown error" 
    });
  }
};

// Get ${modelName.toLowerCase()} by ID
export const get${modelName}ById = async (req: Request, res: Response) => {
  try {
    const ${modelVarName} = await ${modelName}.findById(req.params.id);
    if (!${modelVarName}) {
      return res.status(404).json({ message: "${modelName} not found" });
    }
    res.status(200).json(${modelVarName});
  } catch (error) {
    res.status(500).json({ 
      message: "Failed to fetch ${modelName.toLowerCase()}", 
      error: error instanceof Error ? error.message : "Unknown error" 
    });
  }
};

// Update ${modelName.toLowerCase()} by ID
export const update${modelName} = async (req: Request, res: Response) => {
  try {
    const ${modelVarName} = await ${modelName}.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!${modelVarName}) {
      return res.status(404).json({ message: "${modelName} not found" });
    }
    res.status(200).json(${modelVarName});
  } catch (error) {
    res.status(400).json({ 
      message: "Failed to update ${modelName.toLowerCase()}", 
      error: error instanceof Error ? error.message : "Unknown error" 
    });
  }
};

// Delete ${modelName.toLowerCase()} by ID
export const delete${modelName} = async (req: Request, res: Response) => {
  try {
    const ${modelVarName} = await ${modelName}.findByIdAndDelete(req.params.id);
    if (!${modelVarName}) {
      return res.status(404).json({ message: "${modelName} not found" });
    }
    res.status(200).json({ message: "${modelName} deleted successfully" });
  } catch (error) {
    res.status(500).json({ 
      message: "Failed to delete ${modelName.toLowerCase()}", 
      error: error instanceof Error ? error.message : "Unknown error" 
    });
  }
};
`;
} 