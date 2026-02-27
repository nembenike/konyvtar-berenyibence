export class Konyv {
  constructor(cim, szerzo, kiadasiEv, oldalszam, kolcsonozhetoe) {
    this.cim = cim;
    this.szerzo = szerzo;
    this.kiadasiEv = kiadasiEv;
    this.oldalszam = oldalszam;
    this.kolcsonozhetoe = kolcsonozhetoe;
  }

  toString() {
    return `Cím: ${this.cim} | Szerző: ${this.szerzo} | Kiadási év: ${this.kiadasiEv} | Oldalszám: ${this.oldalszam} | Kölcsönözhető: ${this.kolcsonozhetoe ? 'igen' : 'nem'}`;
  }
}