export interface SchemaField {
  type: 'string' | 'number' | 'boolean' | 'date' | 'array' | 'object';
  required?: boolean;
  default?: any;
  unique?: boolean;
  ref?: string; // For references to other models
}

export interface Schema {
  name: string;
  fields: Record<string, SchemaField | string>; // string is shorthand for { type: 'string' }
}

export interface GeneratedFile {
  path: string;
  content: string;
} 