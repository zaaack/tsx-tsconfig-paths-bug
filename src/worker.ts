import { greet } from '@/utils/helper.js';
import { add } from '@/utils/math.js';

console.log('[worker] starting...');
console.log('[worker]', greet('worker'));
console.log('[worker] 1 + 2 =', add(1, 2));
