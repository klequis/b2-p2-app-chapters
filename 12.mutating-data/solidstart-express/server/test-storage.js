import { getData } from './db/index.js';

async function test() {
  console.log('Testing getData function...');
  try {
    const result = await getData('users', 'data');
    console.log('Result:', result);
    console.log('Type:', typeof result);
    
    if (result) {
      console.log('✅ Success: Data found and retrieved!');
    } else {
      console.log('❌ No data found');
    }
  } catch (error) {
    console.error('❌ Error:', error.message);
  }
}

test();