import { readFile, mkdir, writeFile } from 'fs/promises';
import { join, dirname } from 'path';
import { Schema } from './types.js';
import { generateModel } from './templates/model.js';
import { generateController } from './templates/controller.js';
import { generateRoutes } from './templates/routes.js';
import { generateServer } from './templates/server.js';
import { generatePackageJson } from './templates/package-json.js';
import { generateEnv } from './templates/env.js';
import { generateReadme } from './templates/readme.js';

export async function generateCRUD(schemaPath: string): Promise<void> {
  try {
    // Read and parse the schema file
    const schemaContent = await readFile(schemaPath, 'utf-8');
    const schema: Schema = JSON.parse(schemaContent);

    // Normalize schema fields (convert string shorthand to objects)
    const normalizedSchema = normalizeSchema(schema);

    // Create generated directory structure
    const generatedDir = 'generated';
    const dirs = [
      join(generatedDir, 'models'),
      join(generatedDir, 'controllers'),
      join(generatedDir, 'routes')
    ];

    for (const dir of dirs) {
      await mkdir(dir, { recursive: true });
    }

    // Generate files
    const modelContent = generateModel(normalizedSchema);
    const controllerContent = generateController(normalizedSchema);
    const routesContent = generateRoutes(normalizedSchema);
    const serverContent = generateServer(normalizedSchema);
    const packageJsonContent = generatePackageJson(normalizedSchema);
    const envContent = generateEnv(normalizedSchema);
    const readmeContent = generateReadme(normalizedSchema);

    // Write files
    const modelPath = join(generatedDir, 'models', `${normalizedSchema.name}.model.ts`);
    const controllerPath = join(generatedDir, 'controllers', `${normalizedSchema.name}.controller.ts`);
    const routesPath = join(generatedDir, 'routes', `${normalizedSchema.name}.routes.ts`);
    const serverPath = join(generatedDir, 'server.ts');
    const packageJsonPath = join(generatedDir, 'package.json');
    const envPath = join(generatedDir, '.env');
    const readmePath = join(generatedDir, 'README.md');

    await writeFile(modelPath, modelContent);
    await writeFile(controllerPath, controllerContent);
    await writeFile(routesPath, routesContent);
    await writeFile(serverPath, serverContent);
    await writeFile(packageJsonPath, packageJsonContent);
    await writeFile(envPath, envContent);
    await writeFile(readmePath, readmeContent);

    console.log(`✅ CRUD files generated successfully for ${normalizedSchema.name} in TypeScript!`);
    console.log(`📁 Files created:`);
    console.log(`   - ${modelPath}`);
    console.log(`   - ${controllerPath}`);
    console.log(`   - ${routesPath}`);
    console.log(`   - ${serverPath}`);
    console.log(`   - ${packageJsonPath}`);
    console.log(`   - ${envPath}`);
    console.log(`   - ${readmePath}`);

  } catch (error) {
    if (error instanceof Error) {
      throw new Error(`Failed to generate CRUD files: ${error.message}`);
    }
    throw error;
  }
}

function normalizeSchema(schema: Schema): Schema {
  const normalizedFields: Record<string, any> = {};

  for (const [fieldName, fieldValue] of Object.entries(schema.fields)) {
    if (typeof fieldValue === 'string') {
      // Convert string shorthand to object
      normalizedFields[fieldName] = { type: fieldValue, required: false };
    } else {
      normalizedFields[fieldName] = fieldValue;
    }
  }

  return {
    ...schema,
    fields: normalizedFields
  };
} 