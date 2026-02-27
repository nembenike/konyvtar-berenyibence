import * as readline from 'readline';
import * as fs from 'fs';
import { Konyv } from './Konyv.js';

function kerdes(rl, szoveg) {
  return new Promise(resolve => rl.question(szoveg, resolve));
}

export async function ujKonyv() {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  const cim = await kerdes(rl, 'Cím: ');
  const szerzo = await kerdes(rl, 'Szerző: ');
  const kiadasiEv = parseInt(await kerdes(rl, 'Kiadási év: '));
  const oldalszam = parseInt(await kerdes(rl, 'Oldalszám: '));
  const kolcsonInput = await kerdes(rl, 'Kölcsönözhető? (igen/nem): ');
  const kolcsonozhetoe = kolcsonInput.trim().toLowerCase() === 'igen';

  rl.close();

  return new Konyv(cim, szerzo, kiadasiEv, oldalszam, kolcsonozhetoe);
}

export function beolvas(fajlnev = 'konyvek.csv') {
  const tartalom = fs.readFileSync(fajlnev, 'utf-8');
  const sorok = tartalom.trim().split('\n');

  const adatsorok = sorok[0].toLowerCase().includes('cim') ? sorok.slice(1) : sorok;

  return adatsorok
    .filter(sor => sor.trim() !== '')
    .map(sor => {
      const [cim, szerzo, kiadasiEv, oldalszam, kolcsonozhetoe] = sor.split(',');
      return new Konyv(
        cim.trim(),
        szerzo.trim(),
        parseInt(kiadasiEv.trim()),
        parseInt(oldalszam.trim()),
        kolcsonozhetoe.trim().toLowerCase() === 'igen' || kolcsonozhetoe.trim().toLowerCase() === 'true'
      );
    });
}