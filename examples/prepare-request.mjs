import { open } from 'node:fs/promises';
import { parseArgs } from 'node:util';
import schema from '../request.schema.json' with { type: 'json' };

const delimiters = new Map([['comma', ','], ['tab', '\t'], ['semicolon', ';']]);
const usage = 'Usage: node examples/prepare-request.mjs [--delimiter comma|tab|semicolon] [--expected-columns N] FILE';
const { content: contentRule, expected_columns: columnsRule } = schema.properties;

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      delimiter: { type: 'string', default: 'comma' },
      'expected-columns': { type: 'string' },
      help: { type: 'boolean', short: 'h' },
    },
  });
  if (values.help) {
    console.log(usage);
    return;
  }
  if (positionals.length !== 1) throw new Error(usage);
  const delimiter = delimiters.get(values.delimiter);
  if (!delimiter) throw new Error('Choose comma, tab, or semicolon.');

  const request = { content: '', delimiter };
  const columns = values['expected-columns'];
  if (columns !== undefined) {
    const width = Number(columns);
    if (!/^\d+$/.test(columns) || width < columnsRule.minimum || width > columnsRule.maximum) {
      throw new Error(`Expected columns must be an integer from ${columnsRule.minimum} to ${columnsRule.maximum}.`);
    }
    request.expected_columns = width;
  }

  const contentError = `Input must contain ${contentRule.minLength} to ${contentRule.maxLength} UTF-16 code units.`;
  const file = await open(positionals[0], 'r');
  try {
    const stat = await file.stat();
    if (!stat.isFile()) throw new Error('Input must be a regular file.');
    const maxBytes = contentRule.maxLength * 3 + 3;
    if (stat.size > maxBytes) throw new Error(contentError);
    const bytes = await file.readFile();
    try {
      request.content = new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    } catch {
      throw new Error('Input must be valid UTF-8.');
    }
  } finally {
    await file.close();
  }

  if (request.content.length < contentRule.minLength || request.content.length > contentRule.maxLength) {
    throw new Error(contentError);
  }
  console.log(JSON.stringify(request));
}

try {
  await main();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
