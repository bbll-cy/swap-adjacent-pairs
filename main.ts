import { writeFileSync, readFileSync, readdirSync } from 'node:fs';
const file = readdirSync('/input').shift();
writeFileSync('/output/' + file.replace(/..$/, 'out'), readFileSync('/input/' + file, 'utf8').replace(/([^\n])([^\n])/gu, '$2$1'));