/* 2026.02.27 */

import { beolvas, ujKonyv } from './konyvtarkezeles.js';

const konyvek = beolvas('konyvek.csv');

console.log('Beolvasott könyvek:');
konyvek.forEach(k => console.log(k.toString()));

console.log('\nÚj könyv hozzáadása:');
const uj = await ujKonyv();
konyvek.push(uj);
console.log('Hozzáadva:', uj.toString());


console.log(`\nÖsszegzés`);
console.log(`Könyvek száma összesen: ${konyvek.length}`);

const legRegebbi = konyvek.sort((a, b) => a.kiadasiEv - b.kiadasiEv)[0];
console.log(`\nLegrégebbi könyv:`);
console.log(legRegebbi.toString());

const kolcsonozhetok = konyvek.filter(k => k.kolcsonozhetoe);
console.log(`\nKölcsönözhető könyvek száma: ${kolcsonozhetok.length}`);
console.log('Kölcsönözhető könyvek:');
kolcsonozhetok.forEach(k => console.log(' -', k.toString()));