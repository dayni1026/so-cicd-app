// Import polyfill for TextEncoder/TextDecoder (required for react-router-dom v6 in Node < 18)
import { TextEncoder, TextDecoder } from 'text-encoding';

// Assign to global object
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

// Your existing setup
import '@testing-library/jest-dom';

// Mock for process.env (if needed)
global.process = {
  ...global.process,
  env: {
    ...global.process?.env,
    NODE_ENV: 'test',
    CI: 'true'
  }
};