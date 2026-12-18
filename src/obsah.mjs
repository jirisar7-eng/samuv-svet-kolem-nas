// Samův svět kolem nás — vlastní obsah alfy 0.1.0.
// Obsah není odborně ověřený; před vydáním čeká odborná revize.
export const META = {
  projekt: 'samuv-svet-kolem-nas',
  verze: '0.1.0',
  nazev: { cs: 'Samův svět kolem nás', sk: 'Samov svet okolo nás' },
  vek: { od: 2, do: 8 },
  jazyky: ['cs', 'sk'],
  odborneOvereno: false,
  upozorneni: {
    cs: 'Obsah zatím není odborně ověřený.',
    sk: 'Obsah zatiaľ nie je odborne overený.',
  },
  casovyLimit: null, // bez časových limitů
  maxMoznosti: 3,
};

const m = (id, cs, sk) => ({ id, text: { cs, sk } });

export const SVETY = [
  {
    id: 'zvirata',
    nazev: { cs: 'Zvířata a zvuky', sk: 'Zvieratá a zvuky' },
    popis: {
      cs: 'Poznávej zvířata podle toho, jak vypadají a co dělají.',
      sk: 'Spoznávaj zvieratá podľa toho, ako vyzerajú a čo robia.',
    },
    polozky: [
      {
        id: 'zvirata-pes',
        otazka: { cs: 'Které zvíře štěká?', sk: 'Ktoré zviera šteká?' },
        moznosti: [m('pes', 'Pes', 'Pes'), m('kocka', 'Kočka', 'Mačka'), m('ryba', 'Ryba', 'Ryba')],
        spravnaId: 'pes',
        vysvetleni: { cs: 'Pes štěká. Kočka mňouká a ryba je tichá.', sk: 'Pes šteká. Mačka mňauká a ryba je tichá.' },
      },
      {
        id: 'zvirata-ptak',
        otazka: { cs: 'Které zvíře létá?', sk: 'Ktoré zviera lieta?' },
        moznosti: [m('krava', 'Kráva', 'Krava'), m('ptak', 'Pták', 'Vták'), m('zaba', 'Žába', 'Žaba')],
        spravnaId: 'ptak',
        vysvetleni: { cs: 'Pták má křídla a létá.', sk: 'Vták má krídla a lieta.' },
      },
      {
        id: 'zvirata-ryba',
        otazka: { cs: 'Kde žije ryba?', sk: 'Kde žije ryba?' },
        moznosti: [m('voda', 'Ve vodě', 'Vo vode'), m('strom', 'Na stromě', 'Na strome'), m('nora', 'V noře', 'V nore')],
        spravnaId: 'voda',
        vysvetleni: { cs: 'Ryba žije ve vodě a plave ploutvemi.', sk: 'Ryba žije vo vode a pláva plutvami.' },
      },
      {
        id: 'zvirata-vcela',
        otazka: { cs: 'Který hmyz dělá med?', sk: 'Ktorý hmyz robí med?' },
        moznosti: [m('mravenec', 'Mravenec', 'Mravec'), m('motyl', 'Motýl', 'Motýľ'), m('vcela', 'Včela', 'Včela')],
        spravnaId: 'vcela',
        vysvetleni: { cs: 'Med dělají včely v úlu.', sk: 'Med robia včely v úli.' },
      },
    ],
  },
  {
    id: 'rocni-obdobi',
    nazev: { cs: 'Roční období a počasí', sk: 'Ročné obdobia a počasie' },
    popis: {
      cs: 'Jaro, léto, podzim a zima — co se venku mění.',
      sk: 'Jar, leto, jeseň a zima — čo sa vonku mení.',
    },
    polozky: [
      {
        id: 'obdobi-snih',
        otazka: { cs: 'Kdy padá sníh?', sk: 'Kedy padá sneh?' },
        moznosti: [m('leto', 'V létě', 'V lete'), m('zima', 'V zimě', 'V zime'), m('jaro', 'Na jaře', 'Na jar')],
        spravnaId: 'zima',
        vysvetleni: { cs: 'Sníh padá v zimě, když je venku mráz.', sk: 'Sneh padá v zime, keď je vonku mráz.' },
      },
      {
        id: 'obdobi-listi',
        otazka: { cs: 'Kdy listí ze stromů padá?', sk: 'Kedy lístie zo stromov padá?' },
        moznosti: [m('podzim', 'Na podzim', 'Na jeseň'), m('leto', 'V létě', 'V lete'), m('jaro', 'Na jaře', 'Na jar')],
        spravnaId: 'podzim',
        vysvetleni: { cs: 'Na podzim listí žloutne a padá.', sk: 'Na jeseň lístie žltne a padá.' },
      },
      {
        id: 'obdobi-kvetiny',
        otazka: { cs: 'Kdy začínají kvést první květiny?', sk: 'Kedy začínajú kvitnúť prvé kvety?' },
        moznosti: [m('zima', 'V zimě', 'V zime'), m('jaro', 'Na jaře', 'Na jar'), m('podzim', 'Na podzim', 'Na jeseň')],
        spravnaId: 'jaro',
        vysvetleni: { cs: 'Na jaře se příroda probouzí a květiny kvetou.', sk: 'Na jar sa príroda prebúdza a kvety kvitnú.' },
      },
      {
        id: 'obdobi-dest',
        otazka: { cs: 'Co si vezmeš, když prší?', sk: 'Čo si vezmeš, keď prší?' },
        moznosti: [m('destnik', 'Deštník', 'Dáždnik'), m('slunecni-bryle', 'Sluneční brýle', 'Slnečné okuliare'), m('plavky', 'Plavky', 'Plavky')],
        spravnaId: 'destnik',
        vysvetleni: { cs: 'Deštník tě ochrání před deštěm.', sk: 'Dáždnik ťa ochráni pred dažďom.' },
      },
    ],
  },
  {
    id: 'trideni',
    nazev: { cs: 'Třídění a zahrada', sk: 'Triedenie a záhrada' },
    popis: {
      cs: 'Kam co patří a co roste na zahradě.',
      sk: 'Kam čo patrí a čo rastie v záhrade.',
    },
    polozky: [
      {
        id: 'trideni-papir',
        otazka: { cs: 'Kam patří starý papír?', sk: 'Kam patrí starý papier?' },
        moznosti: [m('modry', 'Do modrého kontejneru', 'Do modrého kontajnera'), m('zeleny', 'Do zeleného kontejneru', 'Do zeleného kontajnera'), m('zluty', 'Do žlutého kontejneru', 'Do žltého kontajnera')],
        spravnaId: 'modry',
        vysvetleni: { cs: 'Papír patří do modrého kontejneru.', sk: 'Papier patrí do modrého kontajnera.' },
      },
      {
        id: 'trideni-plast',
        otazka: { cs: 'Kam patří plastová láhev?', sk: 'Kam patrí plastová fľaša?' },
        moznosti: [m('modry', 'Do modrého kontejneru', 'Do modrého kontajnera'), m('zluty', 'Do žlutého kontejneru', 'Do žltého kontajnera'), m('hnedy', 'Do hnědého kontejneru', 'Do hnedého kontajnera')],
        spravnaId: 'zluty',
        vysvetleni: { cs: 'Plasty patří do žlutého kontejneru.', sk: 'Plasty patria do žltého kontajnera.' },
      },
      {
        id: 'trideni-jablko',
        otazka: { cs: 'Kde roste jablko?', sk: 'Kde rastie jablko?' },
        moznosti: [m('jablon', 'Na jabloni', 'Na jabloni'), m('zahon', 'V záhonu mrkve', 'V záhone mrkvy'), m('les', 'Na smrku', 'Na smreku')],
        spravnaId: 'jablon',
        vysvetleni: { cs: 'Jablka rostou na jabloni.', sk: 'Jablká rastú na jabloni.' },
      },
      {
        id: 'trideni-rostlina',
        otazka: { cs: 'Co potřebuje rostlina k růstu?', sk: 'Čo potrebuje rastlina na rast?' },
        moznosti: [m('voda-slunce', 'Vodu a slunce', 'Vodu a slnko'), m('tma', 'Úplnou tmu', 'Úplnú tmu'), m('snih', 'Jen sníh', 'Len sneh')],
        spravnaId: 'voda-slunce',
        vysvetleni: { cs: 'Rostlina potřebuje vodu, světlo a vzduch.', sk: 'Rastlina potrebuje vodu, svetlo a vzduch.' },
      },
    ],
  },
];

export function najdiSvet(id) {
  return SVETY.find((s) => s.id === id) ?? null;
}
export function vsechnyPolozky() {
  return SVETY.flatMap((s) => s.polozky.map((p) => ({ svetId: s.id, ...p })));
}
