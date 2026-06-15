/* =====================================================
   DATA – Characters & Relationships
===================================================== */
const CHARACTERS = [
  {
    id: 'kata',
    name: 'Kata',
    altName: '(Sarah / Sára)',
    emoji: '👩‍⚕️',
    color: '#f43f5e',
    tags: [
      { label: 'Konfliktus-generáló', cls: 'tag-conflict' },
      { label: 'Passzív-agresszív', cls: 'tag-dark' },
      { label: 'Alfa', cls: 'tag-alpha' },
    ],
    traits: [
      'Kíméletlenül őszinte – "tough love"',
      'Mindenki anyukája/apukája – infantilizáló stílus',
      '"Ki rakta be ezt a zenét?" típusú megjegyzések',
      'Hideg, magabiztosnak látszik, de belül szorong',
      'Fruzsi meghallgatja → Kata kedveli Fruszsit',
      'Gergő karaktere felbossz­antja',
      'Próbálja ignorálni, hogy Gergő utánozza',
    ],
    secret: 'Otthagyta / szétcsalta a férje (aki orvos). Titokban összejött Zelmával, de ezt mélyen eltemette magában. Ez magyarázza a Zelmával szembeni legsúlyosabb passzív agressziót.',
  },
  {
    id: 'dori',
    name: 'Dóri',
    altName: '(Bori / Borka)',
    emoji: '🤝',
    color: '#38bdf8',
    tags: [
      { label: 'Konfliktus-kerülő', cls: 'tag-naive' },
      { label: 'Naíva', cls: 'tag-naive' },
      { label: 'Racionalizáló', cls: 'tag-observer' },
    ],
    traits: [
      'Mindenáron össze akarja tartani a társaságot',
      'Naíva, megmagyarázó, racionalizáló',
      'Katától tartózkodik, mégis próbál simulékony lenni felé',
      'Balázs flörtjét nehezen kezeli – nevet, kitér: "ajjj dehogy"',
      'Zelma sokat pletykál neki → Dóri fontosnak érzi magát, de konfliktust szül',
      'Fruzsit nem tudja megmagyarázni – nem is ismeri igazán',
      'Bencére jobban figyel, mint saját barátnőjére',
    ],
    secret: null,
  },
  {
    id: 'balazs',
    name: 'Balázs',
    altName: '(Zente)',
    emoji: '💪',
    color: '#f59e0b',
    tags: [
      { label: 'Bully', cls: 'tag-conflict' },
      { label: 'Wannabe-alfa', cls: 'tag-alpha' },
      { label: 'Kurva', cls: 'tag-dark' },
    ],
    traits: [
      'Bully – mansplaining, wannabe domináns viselkedés',
      'Dórit és Gergőt lábtörlőként használja',
      'Pannát nem tudja ledominálni, de felnéz rá',
      'Kamaszként kövér volt / nem volt "menő"',
      'Bencének rendszeresen beszól, Zelma ezen nevet',
      'Szimplán egy geci',
    ],
    secret: 'Titkos crush: Fruzsi. Bár ezt soha nem vállalja fel nyilvánosan.',
  },
  {
    id: 'zelma',
    name: 'Zelma',
    altName: '(Flóra / Alíz / Ajsa)',
    emoji: '🦋',
    color: '#a855f7',
    tags: [
      { label: 'Flörtölő', cls: 'tag-social' },
      { label: 'Pletykafészek', cls: 'tag-social' },
      { label: 'Mártír', cls: 'tag-dark' },
    ],
    traits: [
      'Nagyon szociális, flörtölő, pletykás – szarkavar',
      'Fontosabb neki a baráti társaság véleménye, mint a párja',
      'Féltékeny más lányokra',
      'Fake ally – vannak "token" barátai, valójában nem tudja elfogadni őket',
      'Bencével van kapcsolatban – mocsár, de nem akar szakítani',
      'Jóban akar lenni Fruzsival, de néha rivalizál vele Balázs miatt – ezt ő generálja',
      'Gergővel fenntart jó viszonyt, de titokban lenézi',
    ],
    secret: 'A párja (Bence) tudja, hogy szar és szerencsétlen a dolog. Részegen megcsalta a párját egy lánnyal – Kata volt az. Ez magyarázza Kata legsúlyosabb passzív agresszióját Zelmával szemben.',
  },
  {
    id: 'fruzsi',
    name: 'Fruzsi',
    altName: '(Lujza)',
    emoji: '🎭',
    color: '#10b981',
    tags: [
      { label: 'Vicces', cls: 'tag-funny' },
      { label: 'Lázadó / Cinikus', cls: 'tag-dark' },
      { label: 'Programszervező', cls: 'tag-observer' },
    ],
    traits: [
      'Furcsa, edgy, hisztis néha',
      'Legfiatalabb a társaságban',
      'Balázs flörtjeit viccel üti el',
      'Bencét sajnálja – látja, hogy szar Zelmával a kapcsolatuk',
      'Egyszer volt egy randija Bencével – rögtön kiderült, hogy nem kompatibilisek',
      'Pannával összhangban van – mindketten távolságtartók, ezért közelebb engedik egymást',
      'Gergő furaságát értékeli',
    ],
    secret: 'Felszínesen nagyon nyitott, de valójában semmit sem lehet tudni róla. Nem ismert a családja, elzárkózó.',
  },
  {
    id: 'panna',
    name: 'Panna',
    altName: '(Danka)',
    emoji: '⚖️',
    color: '#6366f1',
    tags: [
      { label: 'Domináns', cls: 'tag-alpha' },
      { label: 'Megmondóember', cls: 'tag-conflict' },
      { label: 'Hipokrata', cls: 'tag-dark' },
    ],
    traits: [
      'Bosszúálló, hipokrata, bigott',
      'Tisztán látja az emberi kapcsolatokat – magát viszont nem',
      'Szigorú mindenkivel, nagyok az elvárásai',
      'Apukája nevelte egyedül, vidéki neveltetés, Pestre költözött',
      'Egyedül él – soft spot: ellátja a szomszéd nénit (érzékenység az idősek felé)',
      'Megmondja a "tutit" – bunkónak jön le, de többnyire igaza van; önös érdek is van mögötte',
      'Bencét irritálónak találja: "Man up!"',
      'Balázst kicsit lenézi, de elfogadja tőle a vezető szerepet – kvázi Balázs "csicskása"',
      'Gergőt könnyen irányítja',
    ],
    secret: 'A társaságon belül van egy valaki, aki fontosabb neki mindenki másnál (esetleg önmagánál is?) – de ezt soha nem mutatja meg.',
  },
  {
    id: 'bence',
    name: 'Bence',
    altName: '(Benci)',
    emoji: '😶',
    color: '#64748b',
    tags: [
      { label: 'Megfigyelő', cls: 'tag-observer' },
      { label: 'Flegma', cls: 'tag-dark' },
      { label: 'Vakmerő', cls: 'tag-conflict' },
    ],
    traits: [
      'Elégedetlen – általánosan szomorú',
      'Csendes, kimarad a dolgokból',
      'Megfigyelő, crazy / vakmerő, flegma',
      'Hagyja, hogy megtörténjenek a dolgok',
      'Zelmaval van – de a kapcsolat egy mocsár',
      'Legtöbbet flörtölnek vele (különféle irányokból)',
    ],
    secret: null,
  },
  {
    id: 'gergo',
    name: 'Gergő',
    altName: '(Ágoston)',
    emoji: '🦕',
    color: '#fb923c',
    tags: [
      { label: 'Béna', cls: 'tag-funny' },
      { label: 'Szerethető', cls: 'tag-naive' },
      { label: 'Neurodivergens', cls: 'tag-dark' },
      { label: 'Lustálkodó', cls: 'tag-dark' },
    ],
    traits: [
      'Ízléstelenül vicces, naív, szerencsétlen figura – szerethető',
      'Béna: konfliktust generál ezzel, de nem tulajdonít neki nagy jelentőséget',
      'Lustálkodó – nem veszi ki a részét a munkából',
      'Meg akar felelni a csapatnak – utánozza a többieket (Katát is)',
      'Azt mondja és úgy cselekszik, amit gondol – nála "nem működik a szemüveg"',
      'Nem érti Kata passzív agresszivitását',
      'Szereti amikor Kata generálja a konfliktust – jól szórakozik rajta, ezért bírja',
      'Szereti a shock-faktort amit Dórinál ér el az ízléstelen viccekkel',
      'Viccesen szerencsétlen – körülmények és saját maga együtt teszik',
      'Egy jelenetben: sok a feszültség → kisiet, majd visszajön felfújható DINÓ JELMEZBEN hogy oldja a hangulatot',
    ],
    secret: 'Valamit elbaszott régen – de azonnal bevallja. VAGY: reménytelenül szerelmes valakibe a társaságból, és verseket ír neki.',
  },
];

/* =====================================================
   EDGES – Bidirectional relationships
   type: 'positive' | 'tension' | 'romantic' | 'power' | 'secret'
   Each entry has: source, target, label, description, type
   For directed feel we use "fromDesc" and "toDesc"
===================================================== */
const EDGES = [
  // KATA
  {
    id: 'e-kata-panna',
    source: 'kata', target: 'panna',
    type: 'tension',
    label: 'Bizonytalan viszony',
    fromDesc: 'Kata – bizonytalan, feszült viszony Pannával',
    toDesc: 'Panna – bizonytalan viszony Katával',
  },
  {
    id: 'e-kata-fruzsi',
    source: 'kata', target: 'fruzsi',
    type: 'positive',
    label: 'Kedveli / meghallgatja',
    fromDesc: 'Kata szereti Fruszsit, mert Fruzsi meghallgatja',
    toDesc: 'Fruzsi meghallgatja Katát → Kata kedveli',
  },
  {
    id: 'e-kata-dori',
    source: 'kata', target: 'dori',
    type: 'tension',
    label: 'Tartózkodás / félelem',
    fromDesc: 'Kata irányában Dóri tartózkodik, de simulékony próbál lenni',
    toDesc: 'Kata – Dóri tart tőle, de próbál felé közeledni',
  },
  {
    id: 'e-kata-zelma-secret',
    source: 'kata', target: 'zelma',
    type: 'secret',
    label: 'Titkos múlt + legsúlyosabb passzív agresszió',
    fromDesc: 'Kata a legsúlyosabb passzív agresszióval bánik Zelmával – titkos összekavarodás miatt',
    toDesc: 'Zelma – titokban volt köztük valami (Kata oldalán eltemetve)',
  },
  {
    id: 'e-kata-balazs',
    source: 'kata', target: 'balazs',
    type: 'tension',
    label: 'Hat rá a wannabe dominancia',
    fromDesc: 'Katán hat Balázs wannabe domináns viselkedése',
    toDesc: 'Balázs wannabe-domináns stílusa Katára hatással van',
  },
  {
    id: 'e-kata-gergo',
    source: 'kata', target: 'gergo',
    type: 'tension',
    label: 'Irritáció / utánzás + szórakozás',
    fromDesc: 'Gergő karaktere felbosszantja Katát; Gergő utánozza Katát, Kata nehezen tűri',
    toDesc: 'Gergő utánozza Katát, de nem érti a passzív agresszióját. Szereti amikor Kata generálja a konfliktust – jól szórakozik rajta, épp ezért bírja',
  },
  {
    id: 'e-bence-kata',
    source: 'bence', target: 'kata',
    type: 'romantic',
    label: '"Sára" flört / Vezetőnek látja',
    fromDesc: 'Bence – "Sára" flörtöli Katát és őt látja vezetőnek',
    toDesc: 'Kata – nem viszonozza, de Bence flörtöl vele és őt látja vezetőnek',
  },

  // DORI
  {
    id: 'e-dori-zelma',
    source: 'dori', target: 'zelma',
    type: 'positive',
    label: 'Pletyka-befogadó / mentegető',
    fromDesc: 'Dóri mentegeti Zelmát, befogadja a pletykáit – Zelma nem lát benne ellenfelet',
    toDesc: 'Zelma Dórinak pletykál, Dóriban nem lát ellenfelet',
  },
  {
    id: 'e-dori-balazs',
    source: 'dori', target: 'balazs',
    type: 'tension',
    label: 'Flört / kitérés',
    fromDesc: 'Balázs flörtöl Dórival, Dóri nehezen kezeli, nevetve kitér',
    toDesc: 'Balázs lábtörlőként is használja Dórit',
  },
  {
    id: 'e-dori-bence',
    source: 'dori', target: 'bence',
    type: 'positive',
    label: 'Fokozott figyelem',
    fromDesc: 'Dóri jobban figyel Bencére, mint saját barátnőjére – próbálja bevonni',
    toDesc: 'Bence – Dóri különösen figyel rá',
  },
  {
    id: 'e-dori-fruzsi',
    source: 'dori', target: 'fruzsi',
    type: 'positive',
    label: 'Jóban, de semmi különleges',
    fromDesc: 'Dóri és Fruzsi jóban vannak, de nincs különleges kötődés',
    toDesc: 'Fruzsi – Dórival jóban de semmi kül.',
  },
  {
    id: 'e-dori-panna',
    source: 'dori', target: 'panna',
    type: 'power',
    label: 'Dóri közeledik Pannán keresztül',
    fromDesc: 'Dóri nagyon jóban akar lenni Pannával; ha el akar érni valamit, Pannán keresztül teszi',
    toDesc: 'Panna – Dóri Pannán keresztül érvényesíti akaratát',
  },
  {
    id: 'e-dori-gergo',
    source: 'dori', target: 'gergo',
    type: 'positive',
    label: 'Jószándékú / shock-faktor',
    fromDesc: 'Dóri jószándékú embernek tartja Gergőt',
    toDesc: 'Gergő szereti a shock-faktort amit Dórinál elér az ízléstelen viccekkel – Dóri reakciója szórakoztatja',
  },

  // BALAZS
  {
    id: 'e-balazs-zelma',
    source: 'balazs', target: 'zelma',
    type: 'romantic',
    label: 'Flört / Zelma nyitott',
    fromDesc: 'Zelma a legtöbbet Balázzsal flörtöl – így csapja le Bencéről',
    toDesc: 'Balázs – Zelma felé nyitott, ezzel csapja le Bencét',
  },
  {
    id: 'e-balazs-panna',
    source: 'balazs', target: 'panna',
    type: 'power',
    label: 'Panna dominant – Balázs elfogadja',
    fromDesc: 'Balázs nem tudja ledominálni Pannát, de felnéz rá; kvázi Balázs a csicskása',
    toDesc: 'Panna dominál Balázson, de kicsit lenézi; Balázs elfogadja',
  },
  {
    id: 'e-balazs-fruzsi',
    source: 'balazs', target: 'fruzsi',
    type: 'romantic',
    label: 'Titkos crush / el van ütve',
    fromDesc: 'Balázs titkos crushos Fruzsira – Fruzsi viccel üti el a flörtjeit',
    toDesc: 'Fruzsi: Balázs flörtjeit viccel hárítja',
  },
  {
    id: 'e-balazs-bence',
    source: 'balazs', target: 'bence',
    type: 'tension',
    label: 'Beszólogatás / Zelma nevet',
    fromDesc: 'Balázs rendszeresen beszól Bencének; Zelma ezen nevet',
    toDesc: 'Bence – Balázs céltáblája',
  },
  {
    id: 'e-balazs-gergo',
    source: 'balazs', target: 'gergo',
    type: 'power',
    label: 'Gergő piszkálja a múltat / Balázs lenyomja',
    fromDesc: 'Balázs Gergőt lábtörlőként használja; ha Gergő piszkálja a gimis múltját, Balázs erőből lenyomja',
    toDesc: 'Gergő baszogatja Balázst a gimis múltja miatt – Balázs ezt mindig erőből lenyomja',
  },

  // ZELMA
  {
    id: 'e-zelma-bence',
    source: 'zelma', target: 'bence',
    type: 'romantic',
    label: 'Párkapcsolat – mocsár',
    fromDesc: 'Zelma és Bence párkapcsolatban vannak – régen jó volt, most mocsár; Zelma féltékenykedik',
    toDesc: 'Bence – Zelmával mocsaras a kapcsolat, de bent marad',
  },
  {
    id: 'e-zelma-fruzsi',
    source: 'zelma', target: 'fruzsi',
    type: 'tension',
    label: 'Jóban / de féltékenység Balázs miatt',
    fromDesc: 'Zelma jóban akar lenni Fruzsival, de féltékeny rá is – Balázs miatt; ő generálja a rivalizálást',
    toDesc: 'Fruzsi – elvan Zelmával; Zelma egy randija Bencével szintén szálka',
  },
  {
    id: 'e-zelma-panna',
    source: 'zelma', target: 'panna',
    type: 'tension',
    label: 'Panna szigorú – semmi extra',
    fromDesc: 'Panna szigorú Zelmával – ennyi, semmi extra',
    toDesc: 'Zelma – Pannával néha kapcsolódik a szociális jellege miatt',
  },
  {
    id: 'e-zelma-gergo',
    source: 'zelma', target: 'gergo',
    type: 'tension',
    label: 'Legjobb barát (egyoldalú) / titokban lenézés',
    fromDesc: 'Zelma fenntart jó viszonyt Gergővel – nevet a viccein, de titokban lenézi',
    toDesc: 'Gergő legjobb barátjának tartja Zelmát, mert Zelma röhög a poénjain. Azt hiszi, van nála esélye',
  },

  // FRUZSI
  {
    id: 'e-fruzsi-panna',
    source: 'fruzsi', target: 'panna',
    type: 'positive',
    label: 'Összhang – távolságtartók',
    fromDesc: 'Fruzsi és Panna mindketten távolságtartók → ezért közelebb engedik egymást',
    toDesc: 'Panna – Fruzsi a kicsit ally',
  },
  {
    id: 'e-fruzsi-bence',
    source: 'fruzsi', target: 'bence',
    type: 'tension',
    label: 'Sajnálja / volt randi',
    fromDesc: 'Fruzsi sajnálja Bencét – látja, hogy szar a Zelma-kapcsolat; volt egy randjuk, de nem kompatibilisek',
    toDesc: 'Bence – Fruzsival volt egy randi egyszer',
  },
  {
    id: 'e-fruzsi-gergo',
    source: 'fruzsi', target: 'gergo',
    type: 'tension',
    label: 'Fruzsi értékeli / Gergő nem érti',
    fromDesc: 'Fruzsi értékeli Gergő furaságát – néha vibeolnak',
    toDesc: 'Gergő nem érti Fruzsi furcsaságát, a cinizmusát mindig szó szerint veszi. Nagyon furcsának tartja, tartózkodik tőle',
  },

  // PANNA
  {
    id: 'e-panna-bence',
    source: 'panna', target: 'bence',
    type: 'tension',
    label: '"Man up!" – irritáció',
    fromDesc: 'Panna nagyon irritálónak találja Bencét: "Man up!"',
    toDesc: 'Bence – Panna irritálónak tartja',
  },
  {
    id: 'e-panna-gergo',
    source: 'panna', target: 'gergo',
    type: 'power',
    label: 'Panna irányítja / Gergő felnéz rá',
    fromDesc: 'Panna könnyen irányítja Gergőt',
    toDesc: 'Gergő felnéz Pannára, mert nagyon tisztán látónak tartja',
  },
  {
    id: 'e-gergo-bence',
    source: 'gergo', target: 'bence',
    type: 'tension',
    label: 'Féltékenység – Zelma miatt',
    fromDesc: 'Gergő nem szereti Bencét, mert Zelmával van – féltékeny rá',
    toDesc: 'Bence – Gergő féltékeny rá Zelma miatt',
  },
];

/* =====================================================
   GRAPH ENGINE
===================================================== */
class Graph {
  constructor() {
    this.svg      = document.getElementById('graph-svg');
    this.edgesG   = document.getElementById('edges-layer');
    this.nodesG   = document.getElementById('nodes-layer');
    this.labelsG  = document.getElementById('labels-layer');
    this.tooltip  = document.getElementById('edge-tooltip');
    this.panel    = document.getElementById('char-panel');

    this.width  = 0;
    this.height = 0;
    this.nodes  = {};   // id → {x, y, vx, vy, ...}
    this.edges  = [];

    this.dragging  = null;
    this.panStart  = null;
    this.panOffset = { x: 0, y: 0 };
    this.zoom      = 1;
    this.viewBox   = { x: 0, y: 0 };

    this.activeNode = null;
    this.simRunning = true;
    this.simTick    = 0;

    this._init();
  }

  /* ---- Init ---- */
  _init() {
    this._resize();
    window.addEventListener('resize', () => this._resize());

    // Place nodes in a circle initially – large radius so labels are readable
    const cx = this.width / 2;
    const cy = this.height / 2;
    const r  = Math.min(this.width, this.height) * 0.42;
    CHARACTERS.forEach((c, i) => {
      const angle = (i / CHARACTERS.length) * Math.PI * 2 - Math.PI / 2;
      this.nodes[c.id] = {
        ...c,
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r,
        vx: 0, vy: 0,
        pinned: false,
      };
    });

    this._buildDOM();
    this._bindEvents();
    this._simulate();
  }

  _resize() {
    const wrap = document.querySelector('.canvas-wrapper');
    this.width  = wrap.clientWidth;
    this.height = wrap.clientHeight;
    this.svg.setAttribute('viewBox',
      `${this.viewBox.x} ${this.viewBox.y} ${this.width / this.zoom} ${this.height / this.zoom}`);
  }

  /* ---- DOM ---- */
  _buildDOM() {
    this.edgesG.innerHTML = '';
    this.nodesG.innerHTML = '';
    this.labelsG.innerHTML = '';

    // Edges
    EDGES.forEach(e => {
      const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      path.setAttribute('id', `path-${e.id}`);
      path.classList.add('edge', e.type);
      path.setAttribute('marker-end', `url(#arrow-${e.type})`);
      path.dataset.edgeId = e.id;
      this.edgesG.appendChild(path);

      // mid-label
      const txt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      txt.setAttribute('id', `lbl-${e.id}`);
      txt.classList.add('edge-label');
      txt.textContent = e.label;
      this.labelsG.appendChild(txt);
    });

    // Nodes
    CHARACTERS.forEach(c => {
      const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.setAttribute('id', `node-${c.id}`);
      g.classList.add('node');
      g.dataset.charId = c.id;

      // Glow ring
      const ring = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      ring.classList.add('node-ring');
      ring.setAttribute('r', '34');
      ring.setAttribute('stroke', c.color);
      g.appendChild(ring);

      // Background circle
      const bg = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      bg.classList.add('node-circle');
      bg.setAttribute('r', '26');
      bg.setAttribute('fill', this._hexToRgba(c.color, 0.18));
      bg.setAttribute('stroke', c.color);
      bg.setAttribute('stroke-width', '2');
      g.appendChild(bg);

      // Emoji
      const em = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      em.classList.add('node-emoji');
      em.textContent = c.emoji;
      g.appendChild(em);

      // Name label
      const nm = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      nm.classList.add('node-name');
      nm.setAttribute('dy', '44');
      nm.textContent = c.name;
      g.appendChild(nm);

      // Alt-name
      const alt = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      alt.classList.add('node-altname');
      alt.setAttribute('dy', '57');
      alt.textContent = c.altName;
      g.appendChild(alt);

      this.nodesG.appendChild(g);
    });

    this._updatePositions();
  }

  _updatePositions() {
    CHARACTERS.forEach(c => {
      const n = this.nodes[c.id];
      const g = document.getElementById(`node-${c.id}`);
      if (g) g.setAttribute('transform', `translate(${n.x},${n.y})`);
    });

    EDGES.forEach(e => {
      const src = this.nodes[e.source];
      const tgt = this.nodes[e.target];
      const path = document.getElementById(`path-${e.id}`);
      const lbl  = document.getElementById(`lbl-${e.id}`);
      if (!path || !src || !tgt) return;

      const dx = tgt.x - src.x;
      const dy = tgt.y - src.y;
      const dist = Math.sqrt(dx*dx + dy*dy) || 1;

      // Offset for bidirectional: slight curve
      const offset = 18;
      const mx = (src.x + tgt.x) / 2 + (-dy / dist) * offset;
      const my = (src.y + tgt.y) / 2 + (dx / dist) * offset;

      // Shorten to node radius
      const nr = 28;
      const sx = src.x + (dx / dist) * nr;
      const sy = src.y + (dy / dist) * nr;
      const ex = tgt.x - (dx / dist) * (nr + 6);
      const ey = tgt.y - (dy / dist) * (nr + 6);

      path.setAttribute('d', `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`);

      if (lbl) {
        lbl.setAttribute('x', mx);
        lbl.setAttribute('y', my - 6);
        lbl.setAttribute('text-anchor', 'middle');
      }
    });
  }

  /* ---- Force Simulation ---- */
  _simulate() {
    const step = () => {
      if (this.simRunning && this.simTick < 400) {
        this._tick();
        this.simTick++;
      }
      this._updatePositions();
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  _tick() {
    const REPEL    = 28000;
    const ATTRACT  = 0.025;
    const TARGET   = 300;
    const DAMPEN   = 0.80;
    const CENTER_K = 0.006;

    const nodes = Object.values(this.nodes);
    const cx = this.width / 2;
    const cy = this.height / 2;

    // Repulsion
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i], b = nodes[j];
        const dx = b.x - a.x || 0.01;
        const dy = b.y - a.y || 0.01;
        const dist2 = dx*dx + dy*dy;
        const dist  = Math.sqrt(dist2);
        const force = REPEL / dist2;
        const fx = force * dx / dist;
        const fy = force * dy / dist;
        a.vx -= fx; a.vy -= fy;
        b.vx += fx; b.vy += fy;
      }
    }

    // Attraction along edges
    EDGES.forEach(e => {
      const a = this.nodes[e.source];
      const b = this.nodes[e.target];
      if (!a || !b) return;
      const dx = b.x - a.x;
      const dy = b.y - a.y;
      const dist = Math.sqrt(dx*dx + dy*dy) || 1;
      const delta = dist - TARGET;
      const fx = ATTRACT * delta * dx / dist;
      const fy = ATTRACT * delta * dy / dist;
      a.vx += fx; a.vy += fy;
      b.vx -= fx; b.vy -= fy;
    });

    // Centre gravity
    nodes.forEach(n => {
      n.vx += (cx - n.x) * CENTER_K;
      n.vy += (cy - n.y) * CENTER_K;
    });

    // Integrate
    nodes.forEach(n => {
      if (n === this.dragging || n.pinned) return;
      n.vx *= DAMPEN;
      n.vy *= DAMPEN;
      n.x += n.vx;
      n.y += n.vy;

      // Clamp
      const margin = 70;
      n.x = Math.max(margin, Math.min(this.width - margin, n.x));
      n.y = Math.max(margin, Math.min(this.height - margin, n.y));
    });
  }

  /* ---- Events ---- */
  _bindEvents() {
    // Node click / drag
    this.nodesG.addEventListener('mousedown', e => this._onNodeMouseDown(e));
    this.nodesG.addEventListener('touchstart', e => this._onNodeTouchStart(e), { passive: true });

    // SVG pan
    this.svg.addEventListener('mousedown', e => {
      if (e.target.closest('.node')) return;
      this.panStart = this._svgPoint(e);
      this.svg.style.cursor = 'grabbing';
    });
    window.addEventListener('mousemove', e => this._onMouseMove(e));
    window.addEventListener('mouseup',   e => this._onMouseUp(e));
    window.addEventListener('touchmove', e => this._onTouchMove(e), { passive: false });
    window.addEventListener('touchend',  e => this._onTouchEnd(e));

    // Zoom wheel
    this.svg.addEventListener('wheel', e => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 0.88;
      this._applyZoom(factor);
    }, { passive: false });

    // Edge hover
    this.edgesG.addEventListener('mousemove', e => {
      const path = e.target.closest('.edge');
      if (!path) { this._hideTooltip(); return; }
      const edge = EDGES.find(x => `path-${x.id}` === path.id);
      if (!edge) return;
      this._showTooltip(edge, e.clientX, e.clientY);
    });
    this.edgesG.addEventListener('mouseleave', () => this._hideTooltip());

    // Panel close
    document.getElementById('panel-close').addEventListener('click', () => this._closePanel());

    // Controls
    document.getElementById('btn-zoom-in').addEventListener('click', () => this._applyZoom(1.2));
    document.getElementById('btn-zoom-out').addEventListener('click', () => this._applyZoom(0.8));
    document.getElementById('btn-reset').addEventListener('click', () => this._resetView());
  }

  _onNodeMouseDown(e) {
    const g = e.target.closest('.node');
    if (!g) return;
    const id = g.dataset.charId;
    this.dragging = this.nodes[id];
    this._dragStartX = e.clientX;
    this._dragStartY = e.clientY;
    this._didDrag = false;
    this.simRunning = false;
    e.stopPropagation();
  }
  _onNodeTouchStart(e) {
    const g = e.target.closest('.node');
    if (!g) return;
    const id = g.dataset.charId;
    this.dragging = this.nodes[id];
    const t = e.touches[0];
    this._dragStartX = t.clientX;
    this._dragStartY = t.clientY;
    this._didDrag = false;
  }

  _onMouseMove(e) {
    if (this.dragging) {
      const dx = e.clientX - this._dragStartX;
      const dy = e.clientY - this._dragStartY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) this._didDrag = true;
      const pt = this._svgPoint(e);
      this.dragging.x = pt.x;
      this.dragging.y = pt.y;
      this.dragging.vx = 0; this.dragging.vy = 0;
    } else if (this.panStart) {
      const pt = this._svgPoint(e);
      const ddx = this.panStart.x - pt.x;
      const ddy = this.panStart.y - pt.y;
      this.viewBox.x += ddx;
      this.viewBox.y += ddy;
      this._applyViewBox();
    }
  }
  _onTouchMove(e) {
    if (!this.dragging) return;
    e.preventDefault();
    const t = e.touches[0];
    const dx = t.clientX - this._dragStartX;
    const dy = t.clientY - this._dragStartY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) this._didDrag = true;
    const pt = this._svgPoint(t);
    this.dragging.x = pt.x;
    this.dragging.y = pt.y;
    this.dragging.vx = 0; this.dragging.vy = 0;
  }

  _onMouseUp(e) {
    if (this.dragging) {
      if (!this._didDrag) {
        // It was a click – open panel
        const id = this.dragging.id;
        this._openPanel(id);
      } else {
        // It was a drag – pin the node in place
        this.dragging.pinned = true;
        this.dragging.vx = 0;
        this.dragging.vy = 0;
      }
    }
    this.dragging  = null;
    this.panStart  = null;
    this.svg.style.cursor = 'grab';
    this.simRunning = true;
    this.simTick = 0;
  }
  _onTouchEnd(e) {
    if (this.dragging) {
      if (!this._didDrag) {
        const id = this.dragging.id;
        this._openPanel(id);
      } else {
        this.dragging.pinned = true;
        this.dragging.vx = 0;
        this.dragging.vy = 0;
      }
    }
    this.dragging = null;
  }

  _highlight(charId) {
    const connected = new Set([charId]);
    const edgeIds   = new Set();
    EDGES.forEach(e => {
      if (e.source === charId || e.target === charId) {
        connected.add(e.source);
        connected.add(e.target);
        edgeIds.add(e.id);
      }
    });

    const oneWayIds = ['e-panna-bence', 'e-balazs-bence', 'e-fruzsi-bence', 'e-kata-balazs', 'e-bence-kata'];

    document.querySelectorAll('.node').forEach(g => {
      g.classList.toggle('dimmed', !connected.has(g.dataset.charId));
      g.classList.toggle('active', g.dataset.charId === charId);
    });
    document.querySelectorAll('.edge').forEach(p => {
      const eid = p.dataset.edgeId;
      const e = EDGES.find(x => x.id === eid);
      const isHighlighted = edgeIds.has(eid);
      p.classList.toggle('dimmed',      !isHighlighted);
      p.classList.toggle('highlighted',  isHighlighted);

      if (isHighlighted && e.target === charId && !oneWayIds.includes(eid)) {
        p.setAttribute('marker-start', `url(#arrow-${e.type})`);
      } else {
        p.removeAttribute('marker-start');
      }
    });
    document.querySelectorAll('.edge-label').forEach(t => {
      const eid = t.id.replace('lbl-', '');
      t.classList.toggle('highlighted', edgeIds.has(eid));
    });
  }

  _clearHighlight() {
    document.querySelectorAll('.node').forEach(g => {
      g.classList.remove('dimmed', 'active');
    });
    document.querySelectorAll('.edge').forEach(p => {
      p.classList.remove('dimmed', 'highlighted');
      p.removeAttribute('marker-start');
    });
    document.querySelectorAll('.edge-label').forEach(t => {
      t.classList.remove('highlighted');
    });
  }

  /* ---- Panel ---- */
  _openPanel(charId) {
    const char = CHARACTERS.find(c => c.id === charId);
    if (!char) return;
    this.activeNode = charId;
    this._highlight(charId);

    // Fill panel
    document.getElementById('panel-avatar').textContent = char.emoji;
    document.getElementById('panel-avatar').style.background =
      this._hexToRgba(char.color, 0.2);
    document.getElementById('panel-avatar').style.borderColor = char.color;
    document.getElementById('panel-name').textContent = char.name;
    document.getElementById('panel-altname').textContent = char.altName;

    // Tags
    const tagsEl = document.getElementById('panel-tags');
    tagsEl.innerHTML = '';
    char.tags.forEach(t => {
      const span = document.createElement('span');
      span.className = `tag ${t.cls}`;
      span.textContent = t.label;
      tagsEl.appendChild(span);
    });

    // Traits
    const traitsEl = document.getElementById('panel-traits');
    traitsEl.innerHTML = '';
    char.traits.forEach(tr => {
      const li = document.createElement('li');
      li.textContent = tr;
      traitsEl.appendChild(li);
    });

    // Secret
    const secretSection = document.querySelector('.secret-section');
    const secretEl = document.getElementById('panel-secret');
    if (char.secret) {
      secretSection.style.display = '';
      secretEl.textContent = char.secret;
    } else {
      secretSection.style.display = 'none';
    }

    // Relations
    const relEl = document.getElementById('panel-relations');
    relEl.innerHTML = '';
    const relEdges = EDGES.filter(e => e.source === charId || e.target === charId);
    relEdges.forEach(e => {
      const otherId = e.source === charId ? e.target : e.source;
      const other   = CHARACTERS.find(c => c.id === otherId);
      const desc    = e.source === charId ? e.fromDesc : e.toDesc;
      const colorMap = {
        positive: 'var(--c-positive)',
        tension:  'var(--c-tension)',
        romantic: 'var(--c-romantic)',
        power:    'var(--c-power)',
        secret:   'var(--c-secret)',
      };
      const div = document.createElement('div');
      div.className = 'relation-entry';
      div.dataset.target = otherId;
      div.innerHTML = `
        <span class="relation-dot" style="background:${colorMap[e.type]};box-shadow:0 0 6px ${colorMap[e.type]}"></span>
        <div>
          <div class="rel-name">${other.emoji} ${other.name}</div>
          <div class="rel-desc">${desc}</div>
        </div>`;
      div.addEventListener('click', () => this._openPanel(otherId));
      relEl.appendChild(div);
    });

    this.panel.classList.remove('hidden');
  }

  _closePanel() {
    this.panel.classList.add('hidden');
    this.activeNode = null;
    this._clearHighlight();
  }

  /* ---- Tooltip ---- */
  _showTooltip(edge, cx, cy) {
    const tt = this.tooltip;
    const src = CHARACTERS.find(c => c.id === edge.source);
    const tgt = CHARACTERS.find(c => c.id === edge.target);
    tt.innerHTML = `<strong>${src.name} ↔ ${tgt.name}</strong><span>${edge.fromDesc}</span>`;
    tt.style.left = `${cx}px`;
    tt.style.top  = `${cy}px`;
    tt.classList.remove('hidden');
  }
  _hideTooltip() {
    this.tooltip.classList.add('hidden');
  }

  /* ---- Zoom / Pan ---- */
  _applyZoom(factor) {
    const newZoom = Math.max(0.3, Math.min(3, this.zoom * factor));
    const dz = this.zoom / newZoom;
    const cx = this.viewBox.x + (this.width / this.zoom) / 2;
    const cy = this.viewBox.y + (this.height / this.zoom) / 2;
    this.viewBox.x = cx - (cx - this.viewBox.x) * dz;
    this.viewBox.y = cy - (cy - this.viewBox.y) * dz;
    this.zoom = newZoom;
    this._applyViewBox();
  }

  _applyViewBox() {
    this.svg.setAttribute('viewBox',
      `${this.viewBox.x} ${this.viewBox.y} ${this.width / this.zoom} ${this.height / this.zoom}`);
  }

  _resetView() {
    this.zoom = 1;
    this.viewBox = { x: 0, y: 0 };
    this._applyViewBox();
    // Re-place nodes and unpin all
    const cx = this.width / 2;
    const cy = this.height / 2;
    const r  = Math.min(this.width, this.height) * 0.42;
    CHARACTERS.forEach((c, i) => {
      const angle = (i / CHARACTERS.length) * Math.PI * 2 - Math.PI / 2;
      this.nodes[c.id].x = cx + Math.cos(angle) * r;
      this.nodes[c.id].y = cy + Math.sin(angle) * r;
      this.nodes[c.id].vx = 0;
      this.nodes[c.id].vy = 0;
      this.nodes[c.id].pinned = false;
    });
    this.simRunning = true;
    this.simTick = 0;
  }

  /* ---- Helpers ---- */
  _svgPoint(evt) {
    const pt = this.svg.createSVGPoint();
    pt.x = evt.clientX ?? evt.pageX;
    pt.y = evt.clientY ?? evt.pageY;
    return pt.matrixTransform(this.svg.getScreenCTM().inverse());
  }

  _hexToRgba(hex, alpha) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r},${g},${b},${alpha})`;
  }
}

/* =====================================================
   BOOT
===================================================== */
document.addEventListener('DOMContentLoaded', () => {
  new Graph();
});
