#!/usr/bin/env node

import { Command } from 'commander';
import { generateCRUD } from './generator.js';

const program = new Command();

program
  .name('crudsmith')
  .description('Generate TypeScript CRUD files from JSON schema')
  .version('1.0.0')
  .option('-s, --schema <path>', 'Path to JSON schema file', '')
  .action(async (options) => {
    try {
      if (!options.schema) {
        console.error('❌ Error: Schema path is required. Use --schema or -s option.');
        process.exit(1);
      }

      await generateCRUD(options.schema);
    } catch (error) {
      console.error('❌ Error:', error instanceof Error ? error.message : error);
      process.exit(1);
    }
  });

program.parse(); 