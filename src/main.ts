import { greet } from '@/utils/helper.js';
import { add } from '@/utils/math.js';

console.log('[main] starting...');
console.log('[main]', greet('main'));
console.log('[main] 1 + 2 =', add(1, 2));
