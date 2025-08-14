import { Schema } from '../types.js';

export function generateModel(schema: Schema): string {
  const modelName = schema.name;
  const interfaceName = `I${modelName}`;
  
  // Generate TypeScript interface
  const interfaceFields = Object.entries(schema.fields)
    .map(([fieldName, fieldConfig]) => {
      const field = fieldConfig as any;
      const type = getTypeScriptType(field.type);
      const optional = field.required ? '' : '?';
      return `  ${fieldName}${optional}: ${type};`;
    })
    .join('\n');

  // Generate Mongoose schema
  const schemaFields = Object.entries(schema.fields)
    .map(([fieldName, fieldConfig]) => {
      const field = fieldConfig as any;
      const mongooseType = getMongooseType(field.type);
      const options: string[] = [];
      
      if (field.required) {
        options.push('required: true');
      }
      if (field.unique) {
        options.push('unique: true');
      }
      if (field.default !== undefined) {
        options.push(`default: ${JSON.stringify(field.default)}`);
      }
      if (field.ref) {
        options.push(`ref: '${field.ref}'`);
      }
      
      if (options.length > 0) {
        return `  ${fieldName}: { type: ${mongooseType}, ${options.join(', ')} }`;
      } else {
        return `  ${fieldName}: { type: ${mongooseType} }`;
      }
    })
    .join(',\n');

  const modelContent = `import mongoose, { Schema, Document } from "mongoose";

export interface ${interfaceName} extends Document {
${interfaceFields}
}

const ${modelName}Schema: Schema = new Schema({
${schemaFields}
}, {
  timestamps: true
});

export default mongoose.model<${interfaceName}>("${modelName}", ${modelName}Schema);
`;

  return modelContent;
}

function getTypeScriptType(mongooseType: string): string {
  switch (mongooseType) {
    case 'string':
      return 'string';
    case 'number':
      return 'number';
    case 'boolean':
      return 'boolean';
    case 'date':
      return 'Date';
    case 'array':
      return 'any[]';
    case 'object':
      return 'Record<string, any>';
    default:
      return 'any';
  }
}

function getMongooseType(mongooseType: string): string {
  switch (mongooseType) {
    case 'string':
      return 'String';
    case 'number':
      return 'Number';
    case 'boolean':
      return 'Boolean';
    case 'date':
      return 'Date';
    case 'array':
      return '[Schema.Types.Mixed]';
    case 'object':
      return 'Schema.Types.Mixed';
    default:
      return 'Schema.Types.Mixed';
  }
} 