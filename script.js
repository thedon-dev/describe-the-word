{
  const WORDS = {
    Country:
      "Nigeria,Ghana,Kenya,South Africa,Egypt,Morocco,Ethiopia,Senegal,Brazil,Argentina,Mexico,Canada,Jamaica,Cuba,Peru,Chile,Colombia,France,Germany,Italy,Spain,Portugal,England,Scotland,Ireland,Netherlands,Sweden,Norway,Iceland,Greece,Turkey,Russia,Ukraine,Poland,Switzerland,China,Japan,South Korea,North Korea,India,Pakistan,Thailand,Vietnam,Indonesia,Philippines,Australia,New Zealand,Saudi Arabia,Dubai,Qatar,Israel,Iran,Madagascar,Cameroon,Rwanda,Uganda,Tanzania,Zimbabwe,Singapore,Malaysia",
    Place:
      "Lagos,Abuja,Accra,Nairobi,Cape Town,Paris,London,New York,Los Angeles,Las Vegas,Hollywood,Tokyo,Rome,Venice,Hawaii,Miami,Toronto,Rio de Janeiro,Eiffel Tower,Statue of Liberty,Great Wall of China,Pyramids,Mount Everest,Sahara Desert,Amazon Rainforest,Niagara Falls,Grand Canyon,Times Square,Disneyland,North Pole,Antarctica,The Moon,Mars,Airport,Hospital,Library,Cinema,Stadium,Beach,Market,Church,Mosque,Zoo,Gym,Barbershop,Bank,Supermarket,Petrol station,Prison,Museum,Bakery,Swimming pool,Farm,Island,Volcano,Waterfall,Desert,Jungle,Cave,Castle,Palace,Bus stop,Train station,Classroom,Kitchen,Bathroom,Rooftop,Night club,Wedding hall,Football pitch,Space station",
    Action:
      "Dancing,Swimming,Sneezing,Yawning,Whistling,Juggling,Cooking,Sleeping,Snoring,Running,Jumping,Clapping,Crying,Laughing,Singing,Shouting,Whispering,Knitting,Painting,Fishing,Driving,Flying,Climbing,Skating,Surfing,Boxing,Wrestling,Praying,Texting,Typing,Selfie,Hugging,Winking,Shopping,Bargaining,Ironing,Sweeping,Washing dishes,Brushing teeth,Taking a shower,Tying shoelaces,Proposing,Gossiping,Hiding,Sneaking,Tiptoeing,Stretching,Kneeling,Saluting,Bowing,Waving,Shivering,Sweating,Blinking,Hiccup,Burping,Chewing,Licking,Biting,Pushing,Pulling,Throwing,Catching,Kicking,Diving,Rowing,Cycling,Marching,Moonwalking,Twerking,Planking,Ghosting someone,Sliding into DMs,Live streaming,Binge watching,Speed dating,Online shopping,Taking an exam,Changing a tyre",
    Thing:
      "Umbrella,Toothbrush,Ladder,Mirror,Candle,Pillow,Blanket,Scissors,Hammer,Wallet,Passport,Backpack,Sunglasses,Headphones,Microphone,Television,Remote control,Refrigerator,Microwave,Generator,Ceiling fan,Air conditioner,Laptop,Charger,Power bank,Keyboard,Camera,Drone,Robot,Rocket,Helicopter,Submarine,Bicycle,Motorcycle,Wheelchair,Skateboard,Trampoline,Balloon,Kite,Fireworks,Trophy,Medal,Crown,Necklace,Wedding ring,Wig,Lipstick,Perfume,High heels,Sneakers,Slippers,Tie,Hoodie,Pyjamas,Raincoat,Toilet paper,Soap,Sponge,Bucket,Broom,Calendar,Clock,Alarm,Compass,Map,Globe,Magnet,Battery,Light bulb,Traffic light,Seatbelt,Steering wheel,Parachute,Tent,Sleeping bag,Treasure chest,Piggy bank,Credit card,Receipt,Envelope,Stamp,Newspaper,Dictionary,Chess,Dice,Playing cards,Puzzle,Teddy bear,Doll,Whistle,Drum,Guitar,Piano,Trumpet,Violin,Lottery ticket,Fire extinguisher,Handcuffs,Telescope,Microscope,Thermometer,Bandage,Wheelbarrow",
    Food: "Jollof rice,Fried rice,Pounded yam,Egusi soup,Suya,Puff puff,Chin chin,Plantain,Moi moi,Akara,Pepper soup,Shawarma,Pizza,Burger,Hot dog,Sushi,Spaghetti,Noodles,Pancake,Waffle,Doughnut,Ice cream,Chocolate,Popcorn,Cupcake,Birthday cake,Sandwich,French fries,Fried chicken,Meat pie,Sausage roll,Scrambled eggs,Cornflakes,Yoghurt,Watermelon,Pineapple,Banana,Mango,Avocado,Coconut,Garlic,Onion,Pepper,Tomato,Carrot,Cucumber,Lemon,Strawberry,Grapes,Honey,Peanut butter,Cheese,Milkshake,Smoothie,Coffee,Tea,Lemonade,Zobo,Bubble tea,Chewing gum,Lollipop,Barbecue,Salad,Soup,Taco,Burrito,Dumplings,Croissant,Cotton candy",
    Animal:
      "Elephant,Giraffe,Lion,Tiger,Zebra,Monkey,Gorilla,Kangaroo,Penguin,Dolphin,Shark,Whale,Octopus,Crab,Snail,Snake,Crocodile,Tortoise,Frog,Chameleon,Lizard,Parrot,Owl,Eagle,Peacock,Flamingo,Chicken,Goat,Cow,Pig,Horse,Donkey,Camel,Sheep,Rabbit,Squirrel,Rat,Bat,Cat,Dog,Puppy,Hamster,Mosquito,Cockroach,Butterfly,Bee,Ant,Spider,Scorpion,Jellyfish,Panda,Koala,Sloth,Hippo,Rhino,Cheetah,Hyena,Wolf,Fox,Bear,Polar bear,Unicorn,Dragon,Dinosaur",
    Job: "Doctor,Nurse,Teacher,Lawyer,Pilot,Chef,Farmer,Police officer,Firefighter,Soldier,Astronaut,Dentist,Barber,Tailor,Mechanic,Plumber,Electrician,Carpenter,Photographer,Journalist,Magician,Clown,DJ,Waiter,Cashier,Security guard,Bus conductor,Taxi driver,Delivery rider,Footballer,Boxer,Referee,Coach,Model,Influencer,Youtuber,Comedian,Actor,Singer,Rapper,Pastor,Judge,President,King,Queen,Princess,Pirate,Ninja,Detective,Spy,Scientist,Engineer,Architect,Banker,Accountant,Programmer,Gamer,Lifeguard,Zookeeper,Undertaker,Wedding planner,Makeup artist",
    Expression:
      "Break a leg,Piece of cake,Spill the tea,Spill the beans,Under the weather,Once in a blue moon,Cost an arm and a leg,The ball is in your court,Let the cat out of the bag,Cold feet,Hit the road,Call it a day,Better late than never,When pigs fly,Bite the bullet,On cloud nine,Kill two birds with one stone,Time flies,No pain no gain,It is what it is,Plot twist,Main character,Glow up,Side eye,Touch grass,Rizz,No cap,FOMO,Low key,Vibe check,Red flag,Green flag,Situationship,Throwing shade,Salty,Slay,Big flex,Rent free,Ate and left no crumbs,Living my best life,Mind your business,Speak of the devil,Out of the blue,Back to square one,Cry over spilt milk,Elephant in the room,Hold your horses,Easier said than done,Practice makes perfect,Actions speak louder than words,Every dog has its day,Home sweet home,Good vibes only,Do not disturb,Long time no see,Happy birthday,See you later,God when,Japa",
    "Famous person":
      "MrBeast,Khaby Lame,IShowSpeed,Kai Cenat,PewDiePie,KSI,Logan Paul,Mark Rober,Markiplier,Charli D'Amelio,Zach King,Bella Poarch,Taylor Swift,Beyonce,Rihanna,Drake,Burna Boy,Wizkid,Davido,Tems,Rema,Asake,Ayra Starr,Cristiano Ronaldo,Lionel Messi,Kylian Mbappe,Erling Haaland,Victor Osimhen,Serena Williams,Usain Bolt,LeBron James,Elon Musk,Mark Zuckerberg,Bill Gates,Oprah Winfrey,Kim Kardashian,Selena Gomez,Zendaya,Ed Sheeran,Justin Bieber,Billie Eilish,Ariana Grande,Snoop Dogg,Will Smith,Dwayne Johnson,Keanu Reeves,Tom Holland,Mr Bean,Barack Obama,Nelson Mandela,Albert Einstein,Michael Jackson,Bob Marley,Shakespeare,Spider-Man,Batman,Superman,Shrek,SpongeBob,Mickey Mouse,Santa Claus",
    Random:
      "Rainbow,Thunderstorm,Earthquake,Tornado,Sunset,Shadow,Echo,Dream,Nightmare,Ghost,Zombie,Vampire,Alien,Magic,Wi-Fi,Password,Emoji,Hashtag,Meme,Podcast,Netflix,Instagram,TikTok,WhatsApp,YouTube,Google,Bluetooth,Group chat,Voice note,Screenshot,Traffic jam,Power cut,Black Friday,Valentine's Day,Christmas,New Year,Halloween,World Cup,Olympics,Champions League,Penalty,Red card,Birthday party,Wedding,Honeymoon,Baby shower,Graduation,Job interview,First date,Road trip,Holiday,Weekend,Monday,Gravity,Oxygen,Electricity,Time machine,Superpower,Invisible,Teleport,Karaoke,Hide and seek,Tug of war,Musical chairs,Rock paper scissors,Snakes and ladders,Video game,Fortnite,Minecraft,FIFA,Lottery,Jackpot,Selfie stick,Autocorrect,Spoiler,Cliffhanger,Deja vu,Hangover,Sunburn,Goosebumps,Brain freeze,Tongue twister,Fake news,Breaking news,Dance challenge,Inflation,Recession,Budget,Salary,Overtime",
  };
  const LIST = [],
    seen = new Set();
  for (const c in WORDS)
    for (let w of WORDS[c].split(",")) {
      w = w.trim();
      const k = w.toLowerCase();
      if (!w || seen.has(k)) continue; // never list the same word twice
      seen.add(k);
      LIST.push({ w, c });
    }
  // Start-screen settings. Each value steps through its list of options.
  const OPTS = {
    n: [2, 3, 4, 5, 6],
    win: [3, 5, 7, 10, 15, 20, 25, 30, 40, 50],
    len: [20, 30, 45, 60, 90, 120],
    steal: [10, 15, 20, 30, 45, 60],
  };
  const DEF = { n: 2, win: 10, len: 60, steal: 30 };
  const SETTINGS = [
    ["n", "Teams", ""],
    ["win", "Points to win", ""],
    ["len", "Main turn", "s"],
    ["steal", "Steal", "s"],
  ];
  const MIN_T = 2,
    MAX_T = 6;
  const NAME = ["Team A", "Team B", "Team C", "Team D", "Team E", "Team F"];
  const $ = (id) => document.getElementById(id);
  const stage = $("stage"),
    acts = $("acts");

  let S,
    ac,
    timerId = null,
    lastTick = null;

  function fresh() {
    return {
      phase: "start",
      turn: 0,
      act: null,
      n: 2,
      win: 10,
      used: [],
      scores: [0, 0],
      word: null,
      deck: shuffle(LIST.map((_, i) => i)),
      endAt: 0,
      dur: 60,
      len: 60,
      steal: 30,
      how: "",
      winner: null,
      sound: true,
    };
  }
  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  // Words are dealt from a shuffled deck, like cards: each one comes up once.
  // S.used records every word dealt in the current game, so even if the deck
  // runs out and is reshuffled, words already played this game stay out.
  function draw() {
    const used = new Set(S.used);
    S.deck = S.deck.filter((i) => i < LIST.length && !used.has(i));
    if (!S.deck.length) {
      S.deck = shuffle(LIST.map((_, i) => i).filter((i) => !used.has(i)));
      // Only if every single word has been played this game do we start over.
      if (!S.deck.length) {
        S.used = [];
        S.deck = shuffle(LIST.map((_, i) => i));
      }
    }
    const i = S.deck.pop();
    S.used.push(i);
    return LIST[i];
  }
  function newGameWords() {
    S.used = [];
  }
  function save() {
    try {
      localStorage.setItem("wordsteal", JSON.stringify(S));
    } catch (e) {}
  }
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );

  /* ---------- sound ---------- */
  function audio() {
    try {
      if (!ac)
        ac = new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === "suspended") ac.resume();
    } catch (e) {}
    return ac;
  }
  function tone(f, t0, d, type = "sine", vol = 0.25, f2) {
    const a = audio();
    if (!a || !S.sound) return;
    const o = a.createOscillator(),
      g = a.createGain(),
      t = a.currentTime + t0;
    o.type = type;
    o.frequency.setValueAtTime(f, t);
    if (f2) o.frequency.linearRampToValueAtTime(f2, t + d);
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.setValueAtTime(vol, Math.max(t + 0.01, t + d - 0.05));
    g.gain.linearRampToValueAtTime(0, t + d);
    o.connect(g).connect(a.destination);
    o.start(t);
    o.stop(t + d + 0.02);
  }
  function buzz() {
    tone(110, 0, 1.1, "sawtooth", 0.3);
    tone(116, 0, 1.1, "square", 0.15);
    vib([400, 100, 400]);
  }
  function tick(n) {
    tone(n <= 3 ? 1046 : 880, 0, 0.08, "square", 0.12);
    vib(30);
  }
  function ding() {
    tone(660, 0, 0.12, "triangle", 0.3);
    tone(880, 0.1, 0.12, "triangle", 0.3);
    tone(1320, 0.2, 0.3, "triangle", 0.3);
    vib(80);
  }
  function fanfare() {
    [523, 659, 784, 1046].forEach((f, i) =>
      tone(f, i * 0.14, 0.22, "triangle", 0.3),
    );
    tone(1046, 0.6, 0.6, "triangle", 0.3);
  }
  function sad() {
    tone(392, 0, 0.25, "triangle", 0.25);
    tone(330, 0.25, 0.45, "triangle", 0.25, 300);
  }
  function vib(p) {
    try {
      S.sound && navigator.vibrate && navigator.vibrate(p);
    } catch (e) {}
  }

  let lock = null;
  async function wake() {
    try {
      if (!lock && navigator.wakeLock) {
        lock = await navigator.wakeLock.request("screen");
        lock.addEventListener("release", () => (lock = null));
      }
    } catch (e) {}
  }

  /* ---------- views ---------- */
  const btn = (id, label, cls = "", sub = "") =>
    `<button class="btn ${cls}" id="${id}">${label}${sub ? `<small>${sub}</small>` : ""}</button>`;
  const other = (t) => (t + 1) % S.n;

  function settingsCard() {
    const tiles = SETTINGS.map(([k, label, unit]) => {
      const o = OPTS[k],
        i = o.indexOf(S[k]);
      return `<div class="set"><span>${label}</span><div><button class="mini" data-set="${k},-1" aria-label="${label}: less" ${i <= 0 ? "disabled" : ""}>−</button><b>${S[k]}<small>${unit}</small></b><button class="mini" data-set="${k},1" aria-label="${label}: more" ${i >= o.length - 1 ? "disabled" : ""}>+</button></div></div>`;
    }).join("");
    return `<div class="settings"><div class="sethead"><span>Game settings</span><button class="info" data-info aria-label="What do these settings mean?">i</button></div><div class="grid">${tiles}</div></div>`;
  }
  // Keep the chosen settings when a new game starts.
  function keep(old) {
    S.sound = old.sound;
    for (const k of ["win", "len", "steal"]) S[k] = old[k];
    setTeams(old.n);
  }

  const views = {
    start: () => [
      `<span class="tag">${S.n} teams · 2 players each</span>
<h1>Word Steal</h1>
<p class="lead">Describe the word. Don't say the word.</p>
<ul class="rules">
  <li><i>1</i><span>Describe the word to your teammate in <b>${S.len} seconds</b>, without saying it. Got it? <b>1 point.</b></span></li>
  <li><i>2</i><span>Missed? The next team gets a <b>${S.steal}-second steal</b>, then still plays its own turn.</span></li>
  <li><i>3</i><span>Said the word? The steal uses a <b>brand-new word</b>. First to <b>${S.win}</b> wins.</span></li>
</ul>
<p class="lead">Tap <b>i</b> below for the full rules.</p>`,
      settingsCard() + btn("go", "Start game", "", "Team A goes first"),
    ],
    turn: () => [
      `<span class="tag">${NAME[S.turn]}'s turn</span>
<h2>Describer, take the phone</h2>
<p class="lead">Keep the screen away from your teammate. You'll have ${S.len} seconds once you start.</p>`,
      btn("spin", "Spin for a word"),
    ],
    spin: () => [
      `<span class="tag">${NAME[S.turn]}'s turn</span>
<h2>Spinning…</h2>
<div class="slot" id="slot"><div class="word" id="slotw">?</div></div>
<p class="lead" id="slotc">&nbsp;</p>`,
      btn("x", "Spinning…", "ghost"),
    ],
    ready: () => [
      `<span class="tag">${NAME[S.turn]}'s turn</span>
<h2>Your word is ready</h2>
<div class="slot"><div class="word">?</div></div>
<p class="lead">It stays hidden until you tap. The ${S.len} seconds start the moment it shows.</p>`,
      btn("start", "Show word", "", `${S.len} seconds start now`),
    ],
    play: () => clock(),
    steal: () => clock(),
    missed: () =>
      S.how === "said"
        ? [
            `<span class="tag">${NAME[S.turn]}</span>
<h2>Oops, the word was said</h2>
<p class="lead">No point for ${NAME[S.turn]}. ${NAME[other(S.turn)]} now gets a ${S.steal}-second steal with a <b>new word</b>, then its own ${S.len}-second turn.</p>`,
            btn("allow", `${NAME[other(S.turn)]}: ${S.steal}-second steal`, "", "Pass the phone"),
          ]
        : [
            `<span class="tag">${NAME[S.turn]}</span>
<h2>Time's up!</h2>
<p class="lead">No point for ${NAME[S.turn]}. ${NAME[other(S.turn)]} can steal it with ${S.steal} seconds, then plays its own ${S.len}-second turn.</p>`,
            btn("allow", `Let ${NAME[other(S.turn)]} steal`) +
              btn("nosteal", "Skip the steal", "quiet"),
          ],
    stealHand: () => [
      `<span class="tag">${NAME[S.act]} · steal</span>
<h2>${NAME[S.act]} describer, take the phone</h2>
<div class="slot"><div class="word">?</div></div>
<p class="lead">${S.fresh ? "This is a new word. " : ""}It is hidden. Keep the screen away from your teammate. The ${S.steal} seconds start the moment it shows.</p>`,
      btn("start", "Show word", "", `${S.steal} seconds start now`),
    ],
    result: () => {
      const r = S.how; // "a" point to act team, "none"
      const head =
        r === "none" ? "Nobody gets it" : `Point to ${NAME[S.act]}!`;
      const nxt = NAME[other(S.turn)];
      const sub =
        (r === "none"
          ? "The word is out of the game."
          : S.act === S.turn
            ? "Got it on the first try."
            : "Stolen!") +
        (S.act !== S.turn ? ` Now ${nxt} plays its own ${S.len}-second turn.` : "");
      return [
        `<span class="tag">The word was</span>
<div class="word">${esc(S.word.w)}</div>
<h2>${head}</h2>
<p class="lead">${sub}</p>`,
        btn(
          "next",
          `${NAME[other(S.turn)]}'s turn`,
          "",
          "Pass the phone",
        ),
      ];
    },
    win: () => [
      `<span class="tag">Game over</span>
<h1>${NAME[S.winner]} wins!</h1>
<p class="lead">The last word was <b>${esc(S.word.w)}</b>.</p>
<ol class="standings">${S.scores
        .map((sc, i) => [sc, i])
        .sort((a, b) => b[0] - a[0])
        .map(([sc, i]) => `<li style="--c:var(--t${i})"><span>${NAME[i]}</span><span>${sc}</span></li>`)
        .join("")}</ol>`,
      btn("again", "Play again", "", "Scores reset, new words"),
    ],
  };

  function clock() {
    const rem = Math.max(0, Math.ceil((S.endAt - Date.now()) / 1000));
    return [
      `<span class="tag">${S.phase === "steal" ? NAME[S.act] + " · steal" : NAME[S.act]}</span>
<div class="num" id="num">${rem}</div>
<div class="bar"><i id="bar"></i></div>
<div class="word">${esc(S.word.w)}</div>
<p class="lead">${esc(S.word.c)}</p>`,
      `<div class="row">${btn("got", "We got it!", "good")}${btn("said", "Said the word", "ghost")}</div>`,
    ];
  }

  function render() {
    const [main, foot] = views[S.phase]();
    stage.innerHTML = main;
    acts.innerHTML = foot;
    stage.classList.remove("hurry");
    stage.classList.toggle("scroll", S.phase === "start");
    if (S.act === null) document.body.removeAttribute("data-t");
    else {
      document.body.dataset.t = S.act;
      document.body.style.setProperty("--tc", `var(--t${S.act})`);
    }
    paintScores();
    $("toWin").innerHTML = `First<br />to ${S.win}`;
    $("soundBtn").textContent = "Sound: " + (S.sound ? "on" : "off");
    if (S.phase === "play" || S.phase === "steal") runClock();
    else stopClock();
    save();
  }

  function paintScores() {
    const sc = $("scores"),
      many = S.n > 2;
    sc.classList.toggle("many", many);
    sc.style.setProperty("--cols", S.n <= 3 ? S.n : Math.ceil(S.n / 2));
    sc.innerHTML = S.scores
      .map(
        (v, i) =>
          `<div class="chip${S.act === i ? " on" : ""}" style="--c:var(--t${i})"><span>${many ? NAME[i].slice(5) : NAME[i]}</span><b>${v}</b></div>`,
      )
      .join("");
    $("fixes").innerHTML = S.scores
      .map(
        (v, i) =>
          `<div class="fix"><span>${NAME[i]}</span><button class="mini" data-fix="${i},-1" aria-label="${NAME[i]} minus one">−</button><b>${v}</b><button class="mini" data-fix="${i},1" aria-label="${NAME[i]} plus one">+</button></div>`,
      )
      .join("");
  }
  function setTeams(n) {
    S.n = Math.min(MAX_T, Math.max(MIN_T, n));
    S.scores = Array(S.n).fill(0);
  }

  /* ---------- timer ---------- */
  function runClock() {
    stopClock();
    lastTick = null;
    update();
    timerId = setInterval(update, 100);
  }
  function stopClock() {
    if (timerId) clearInterval(timerId);
    timerId = null;
  }
  function update() {
    const ms = S.endAt - Date.now(),
      rem = Math.max(0, Math.ceil(ms / 1000));
    const n = $("num"),
      b = $("bar");
    if (n) n.textContent = rem;
    if (b) b.style.width = Math.max(0, (ms / (S.dur * 1000)) * 100) + "%";
    stage.classList.toggle("hurry", rem <= 10);
    if (rem <= 5 && rem > 0 && rem !== lastTick) {
      lastTick = rem;
      tick(rem);
    }
    if (ms <= 0) {
      stopClock();
      buzz();
      miss("time");
    }
  }

  /* ---------- game flow ---------- */
  function miss(how) {
    if (S.phase === "play") {
      S.phase = "missed";
      S.how = how;
    } else {
      S.how = "none";
      S.phase = "result";
      sad();
    }
    render();
  }
  function point() {
    S.scores[S.act]++;
    if (S.scores[S.act] >= S.win) {
      S.winner = S.act;
      S.phase = "win";
      fanfare();
      render();
      confetti();
      return;
    }
    S.how = "a";
    S.phase = "result";
    ding();
    render();
  }
  function confetti() {
    const cols = ["#ffc928", "#e8452c", "#1f6fe0", "#1f9d55", "#fff"];
    for (let i = 0; i < 60; i++) {
      const d = document.createElement("i");
      d.className = "conf";
      d.style.left = Math.random() * 100 + "%";
      d.style.background = cols[i % cols.length];
      d.style.animationDuration = 1.8 + Math.random() * 2 + "s";
      d.style.animationDelay = Math.random() * 0.8 + "s";
      stage.appendChild(d);
    }
  }
  // Decoration words for the spin animation: never the real pick and never a
  // word already played this game, so nothing on screen looks like a repeat.
  function flick() {
    const used = new Set(S.used);
    for (let k = 0; k < 20; k++) {
      const i = Math.floor(Math.random() * LIST.length);
      if (!used.has(i)) return LIST[i];
    }
    return { w: "…", c: "" };
  }
  function spin() {
    S.word = draw();
    S.phase = "spin";
    render();
    const slot = $("slot"),
      w = $("slotw"),
      c = $("slotc");
    let step = 0,
      delay = 35;
    const t0 = Date.now();
    const roll = () => {
      if (S.phase !== "spin") return;
      const last = step >= 20 || Date.now() - t0 > 2400,
        pick = last
          ? { w: "?", c: "Word picked" }
          : flick();
      w.textContent = pick.w;
      c.textContent = pick.c;
      slot.classList.remove("go");
      void slot.offsetWidth;
      slot.classList.add("go");
      if (!last) {
        tone(500 + step * 20, 0, 0.03, "square", 0.06);
        step++;
        delay *= 1.1;
        setTimeout(roll, delay);
      } else {
        setTimeout(() => {
          if (S.phase === "spin") {
            S.phase = "ready";
            render();
          }
        }, 650);
      }
    };
    roll();
  }

  const on = {
    go() {
      S.phase = "turn";
      S.act = S.turn;
      render();
      wake();
    },
    spin,
    start() {
      const steal = S.phase === "stealHand";
      S.dur = steal ? S.steal : S.len;
      S.endAt = Date.now() + S.dur * 1000;
      S.phase = steal ? "steal" : "play";
      render();
      wake();
    },
    got: point,
    said() {
      stopClock();
      buzz();
      miss("said");
    },
    allow() {
      S.act = other(S.turn);
      // The word was spoken aloud, so the steal needs a fresh one.
      S.fresh = S.how === "said";
      if (S.fresh) S.word = draw();
      S.phase = "stealHand";
      render();
    },
    nosteal() {
      S.how = "none";
      S.phase = "result";
      render();
    },
    next() {
      S.turn = other(S.turn);
      S.act = S.turn;
      S.word = null;
      S.fresh = false;
      S.phase = "turn";
      render();
    },
    again() {
      const old = S;
      S = fresh();
      keep(old);
      S.deck = old.deck; // carry on through the same deck: fewer repeats next game too
      newGameWords();
      S.phase = "turn";
      S.act = 0;
      render();
    },
  };

  acts.addEventListener("click", (e) => {
    if (e.target.closest("[data-info]")) return openInfo();
    const t = e.target.closest("[data-set]");
    if (t && S.phase === "start") {
      const [k, d] = t.dataset.set.split(","),
        o = OPTS[k],
        v = o[Math.min(o.length - 1, Math.max(0, o.indexOf(S[k]) + Number(d)))];
      if (k === "n") setTeams(v);
      else S[k] = v;
      render();
      return;
    }
    const b = e.target.closest("button");
    if (!b || !on[b.id]) return;
    audio();
    on[b.id]();
  });

  /* ---------- menu ---------- */
  const sheet = $("sheet");
  $("menuBtn").onclick = () => sheet.classList.add("on");
  $("closeBtn").onclick = () => sheet.classList.remove("on");
  sheet.addEventListener("click", (e) => {
    if (e.target === sheet) sheet.classList.remove("on");
    const f = e.target.closest("[data-fix]");
    if (!f) return;
    const [t, d] = f.dataset.fix.split(",").map(Number);
    S.scores[t] = Math.max(0, S.scores[t] + d);
    paintScores();
    save();
  });
  $("soundBtn").onclick = () => {
    S.sound = !S.sound;
    audio();
    render();
  };
  let sure = false;
  $("newBtn").onclick = (e) => {
    if (!sure) {
      sure = true;
      e.target.textContent = "Tap again to reset scores";
      setTimeout(() => {
        sure = false;
        e.target.textContent = "New game";
      }, 3000);
      return;
    }
    sure = false;
    e.target.textContent = "New game";
    const old = S;
    S = fresh();
    keep(old);
    sheet.classList.remove("on");
    render();
  };
  /* ---------- how it works ---------- */
  const info = $("info");
  function openInfo() {
    $("infoBody").innerHTML = `
<dl>
  <dt>Main turn <em>${S.len} seconds</em></dt>
  <dd>Your team's own turn. The describer sees a word and has this long to get their teammate to say it. Getting it scores 1 point.</dd>
  <dt>Steal <em>${S.steal} seconds</em></dt>
  <dd>A bonus chance for the next team when the main turn fails. If they guess it in time, they take the point. The steal does not replace their turn: they still play their own main turn straight after.</dd>
  <dt>Time ran out</dt>
  <dd>The next team steals with the <b>same word</b>, since they only heard clues. The steal can be skipped.</dd>
  <dt>Said the word</dt>
  <dd>The describer said the word (or part of it). The next team steals with a <b>brand-new word</b>, because everyone just heard the old one.</dd>
  <dt>Points to win <em>${S.win}</em></dt>
  <dd>The first team to reach this score wins the game.</dd>
  <dt>Teams <em>${S.n}</em></dt>
  <dd>Turns go round in order: ${NAME.slice(0, S.n).join(" → ")} → back to ${NAME[0]}. Each team needs at least 2 players: one describes, the rest guess.</dd>
  <dt>Popular timings</dt>
  <dd><b>Quick:</b> 30-second turns, 15-second steals. <b>Classic:</b> 60-second turns, 30-second steals.</dd>
</dl>`;
    sheet.classList.remove("on");
    info.classList.add("on");
  }
  $("infoClose").onclick = () => info.classList.remove("on");
  info.addEventListener("click", (e) => {
    if (e.target === info) info.classList.remove("on");
  });
  $("helpBtn").onclick = openInfo;

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible" && timerId) wake();
  });

  /* ---------- boot ---------- */
  function start(data) {
    let d = data && data.phase ? data : null;
    if (!d)
      try {
        d = JSON.parse(localStorage.getItem("wordsteal"));
      } catch (e) {}
    S =
      d && d.phase && views[d.phase]
        ? Object.assign(fresh(), d)
        : fresh();
    if (!Array.isArray(S.scores) || S.scores.length < MIN_T) setTeams(2);
    S.n = S.scores.length;
    for (const k of ["win", "len", "steal"])
      if (!OPTS[k].includes(S[k])) S[k] = DEF[k];
    if (!Array.isArray(S.used)) S.used = [];
    if (S.phase === "spin") S.phase = S.word ? "ready" : "turn";
    if (S.phase === "stealReady") S.phase = "stealHand";
    render();
  }
  window.claude?.hot?.snapshot?.(() => S);
  window.claude?.hot?.ready
    ? window.claude.hot.ready(start)
    : start(window.claude?.hot?.data ?? {});
}
