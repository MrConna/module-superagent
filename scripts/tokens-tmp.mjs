import { readTokens } from '@dsh-workbench/shared/host';

const found = readTokens([process.cwd(), 'C:\\Users\\666\\.dsh\\workbench\\diy', 'C:\\Users\\666\\.dsh\\profiles\\desktop']);
console.log('dsw', found.dsw?.package, found.dsw?.version, found.dsw?.file);
console.log('wb', found.wb?.package, found.wb?.version, found.wb?.file);
const names = (found.dsw?.entries ?? []).map((one) => one.name);
console.log('dsw count', names.length);
console.log(names.join('\n'));
