// Nytt i appen – en lista som både bruksanvisningen (guide.html) och startsidans notis läser.
// Lägg NYASTE först. roller: forare, handskottare, ue, ekonom, admin.
// Regel (CLAUDE.md): ändras något som påverkar hur användaren gör → uppdatera guide.html och lägg en rad här.
window.LPV_NYHETER = [
  { id: '2026-12-12-stall-utan-tackning', datum: '2026-12-12', roller: ['forare', 'admin'],
    titel: '🤖 Stalltvätt: fungerar utan täckning',
    text: 'Kvittera larm, starta roboten eller flytta den till en annan box även när det saknas täckning i stallet. Det du trycker syns direkt och sparas med rätt klockslag så fort telefonen får kontakt igen. Var 5:e box har också fått en siffra, så att det är lättare att hitta rätt i långa rader.' },
  { id: '2026-12-12-stall-halvminuter', datum: '2026-12-12', roller: ['admin'],
    titel: '🤖 Stalltvätt: halva minuter per box',
    text: 'I ✏️ Redigera stallet går Min per box nu att skriva med halva minuter, t.ex. 3,5 för tillväxtstallen. Boxarna i översikten är också tunnare, så att 52 boxar per rad får plats utan lång scrollning.' },
  { id: '2026-11-19-snopriser', datum: '2026-11-19', roller: ['admin', 'ekonom'],
    titel: '❄️ Snöpriser – in och ut',
    text: 'Längst ner i 💰 Ekonomi: standardpriset per område, vad vi betalar UE och vad kunden betalar. UE-kortet har 💰 Pris in (och jouren), kundkortet 💰 Snöpris ut – tomt betyder att standardpriset gäller.' },
  { id: '2026-11-19-makulera', datum: '2026-11-19', roller: ['ekonom', 'admin'],
    titel: '⛔ Makulera fakturaunderlag',
    text: 'Längst ner i 💰 Ekonomi finns 📄 Skapade underlag. ⛔ Makulera stämplar PDF:en MAKULERAD med samma nummer och flyttar den till mappen Makulerade. 🔁 Makulera och gör nytt lägger tillbaka raderna i kortet så att du kan rätta.' },
  { id: '2026-11-19-avsluta-snofall', datum: '2026-11-19', roller: ['admin', 'forare', 'handskottare', 'ue'], modul: 'sno',
    titel: '⏹ Snöfallet kan avslutas',
    text: 'När alla fastigheter är ✅ avslutas snöfallet av sig självt, och Snöjour visar ⏹ Snöfallet avslutat. Admin kan också trycka ⏹ Avsluta snöfall i Snöjour eller på 🎯 Tavlan.' },
  { id: '2026-11-19-forhandsgranska', datum: '2026-11-19', roller: ['ekonom', 'admin'],
    titel: '👁 Förhandsgranska fakturaunderlaget',
    text: 'I 💰 Ekonomi finns 👁 Förhandsgranska bredvid 📄 Fakturaunderlag (PDF). Du ser underlaget precis som det blir – men inget sparas i Drive och inget FU-nummer tas. Går bra även innan förarna skrivit under.' },
  { id: '2026-11-19-snojour-rensad', datum: '2026-11-19', roller: ['forare', 'handskottare', 'ue'], modul: 'sno',
    titel: '❄️ Lugnare Snöjour',
    text: 'Håller du telefonen stående följer kartan med upp när du sveper ner till fastigheterna – mer plats för korten. Liggande sitter kartan kvar till vänster. ⚠️ Lägg ut hinder och 👍 Uppfattat är borta – 🆕 visar fortfarande när en fastighet flyttats till dig.' },
  { id: '2026-11-19-nytt-snofall', datum: '2026-11-19', roller: ['admin'], modul: 'sno',
    titel: '❄️ Snöjour frågar om nytt snöfall',
    text: 'Startar du snöpasset och senaste snöfallet är äldre än 18 timmar frågar appen om det är ett nytt snöfall. OK nollställer fastigheterna (kulorna ligger kvar), Avbryt fortsätter på samma. Förare får en påminnelse om att säga till admin.' },
  { id: '2026-11-18-kund-fastighet', datum: '2026-11-18', roller: ['admin'],
    titel: '💼 Fastigheterna hör till kundkorten',
    text: 'Varje snöfastighet pekar nu på ett kundkort i 💼 Kunder – där fakturan ska gå. I ⚙️ Register: 🔗 Visa vad som kopplas → 🔗 Koppla gör det för alla på en gång. Kundkortet visar 🏠 Fastigheter, och ✏️ Ändra uppgifter fyller i org.nr och adress.' },
  { id: '2026-11-18-bara-snojour', datum: '2026-11-18', roller: ['handskottare', 'ue'],
    titel: '🧹 Renare startsida',
    text: 'Passformuläret och "Logga in på en dator" är borta från din startsida – du registrerar allt i ❄️ Snöjour (▶️ Starta snöpass och ✅ Klar). 📋 Mina pass finns kvar för att rätta och skriva under.' },
  { id: '2026-11-18-gul-prick', datum: '2026-11-18', roller: ['forare', 'handskottare', 'ue'], modul: 'sno',
    titel: '🟡 Gul prick = den andra är klar',
    text: 'Ni frågade hur man ser om traktorn redan har varit på en fastighet – det syns i Snöjour. Pricken på kartan blir gul när den andra är klar och det är din tur. I listan står båda, och ✅ med klockslag när någon är färdig. Saknas ✅ har den andra inte varit där än – ta en annan först. Tack för frågan!' },
  { id: '2026-11-18-maskin2', datum: '2026-11-18', roller: ['admin'], modul: 'sno',
    titel: '🚜 En maskin till på fastigheten',
    text: 'I Snöplaneringen får kortet ett ＋-hål bredvid traktorn när det första hålet är fyllt. Dra dit en maskin till, t.ex. en liten vid sidan av plogen. Båda förarna ser fastigheten i Snöjour och markerar sin del – tiden räknas per maskin. Storleken stoppar inte längre: alla maskiner får läggas på alla fastigheter.' },
  { id: '2026-11-17-pass-forst', datum: '2026-11-17', roller: ['forare', 'handskottare', 'ue', 'admin'], modul: 'sno',
    titel: '▶️ Starta snöpasset först',
    text: 'Nu går det inte att trycka ✅ Klar på dina egna fastigheter förrän du startat snöpasset. Står det "▶️ Starta snöpasset först" på knappen saknas bara passet. Röjningstiden räknas från passet – annars hamnar markeringen utanför tidrapporten. Markerar en arbetsledare åt någon annan behövs inget pass.' },
  { id: '2026-11-16-valkomst-knapp', datum: '2026-11-16', roller: ['admin'],
    titel: '📦 Välkomstpaketet väntar på knappen',
    text: 'Lägger du in en ny person skickas inget längre automatiskt. Lägg in alla, sätt roller och moduler och fördela jobben – tryck sedan 📦 Välkomstpaket när du är klar. Personen står som "Välkomstpaket inte skickat" tills dess, så ingen glöms bort.' },
  { id: '2026-11-16-packlista-av', datum: '2026-11-16', roller: ['forare', 'handskottare', 'ue', 'ekonom', 'admin'],
    titel: '🎒 Packlistan pausad – och ❄️ Snöjour högst upp',
    text: 'Fordonschecken och packlistan är avstängd tills vidare: startsidan är öppen direkt, du kan fylla i passet utan att bocka av något. Under snösäsong ligger ❄️ Snöjour – karta & GPS som egen knapp högst upp, i stället för längst ner i passformuläret. Även väljaren Nya/ÄTA är borttagen – allt du registrerar blir ett vanligt jobb.' },
  { id: '2026-11-16-kort-still', datum: '2026-11-16', roller: ['admin'], modul: 'sno',
    titel: '🧹 Handskottarhål på alla fastigheter – och korten ligger still',
    text: 'Varje fastighetskort i Snöplaneringen har nu ett 🧹-hål, även innan handytorna är ritade (det blir ＋ för fler). Korten ligger kvar under sin ort när du lägger på traktor eller handskottare – gruppen "Väntar på traktor" är borttagen, ortrubriken räknar i stället hur många som saknar traktor. Drar du dit någon som inte är bockad som Handskottare frågar appen och bockar i det åt dig.' },
  { id: '2026-11-13-ta-bort-person', datum: '2026-11-13', roller: ['admin'],
    titel: '🗑 Ta bort personal och UE',
    text: 'Personer har nu en 🗑 Ta bort-knapp (Personal och UE). Utan pass försvinner personen helt, med pass blir hen inaktiv så att timmarna finns kvar. Ett UE-företag går att ta bort när ingen aktiv person finns kvar.' },
  { id: '2026-11-12-tvatt-radarn', datum: '2026-11-12', roller: ['admin'],
    titel: '🧽 Tvättschemat i Radarn',
    text: 'Varje tvätt i tvättkalendern blir nu ett jobb i Radarn. Dra en annan kula till jobbet för att lämna över tvätten – personen ser den i Dagens pass.' },
  { id: '2026-11-12-roboten-klar', datum: '2026-11-12', roller: ['forare', 'handskottare', 'ue'],
    titel: '🤖 Roboten klar',
    text: 'Längre stalltvätt börjar som "🤖 Starta robot". Tryck 🤖 Roboten klar när den kört färdigt, så blir resten vanliga tvättpass.' },
  { id: '2026-11-12-alla-resurser', datum: '2026-11-12', roller: ['admin'], modul: 'sno',
    titel: '❄️ Alla resurser i Snöplaneringen',
    text: 'Alla admins ser nu både LPV:s och Klarytas förare och handskottare i kulpåsen – grupperade som 🏠 LPV, 🏠 Klaryta och 🤝 UE.' },
  { id: '2026-11-12-mina-pass', datum: '2026-11-12', roller: ['forare', 'handskottare', 'ue'],
    titel: '📋 Mina pass – rätta och skriv under',
    text: 'På startsidan: 📋 Mina pass. Rätta det som är fel med ✏️ och tryck sedan ✍️ Skriv under. Efter det kan bara arbetsledningen ändra.' },
  { id: '2026-11-12-underskrift-ekonomi', datum: '2026-11-12', roller: ['ekonom', 'admin'], modul: 'ekonomi',
    titel: '✍️ Underskrivna pass i Ekonomi',
    text: 'Förarna skriver nu under sina pass. I Ekonomi syns ✍️ efter namnet, och appen varnar om du fakturerar pass som inte är underskrivna.' },
  { id: '2026-11-12-ny-kund', datum: '2026-11-12', roller: ['admin'], modul: 'offerter',
    titel: '＋ Ny kund under Kunder',
    text: 'Under 💼 Kunder finns ＋ Ny kund: företag/BRF eller privatperson. Kunden går sedan att välja i offerter och i Ekonomi.' },
  { id: '2026-11-12-ekonom-bolag', datum: '2026-11-12', roller: ['ekonom', 'admin'], modul: 'ekonomi',
    titel: '💰 Ekonomi: filtrera på bolag',
    text: 'Ser du både LPV och Klaryta i Ekonomi finns Alla · LPV · Klaryta överst. Admin på LPV väljer på personalkortet (💰 Ekonomen ser) vilka bolag en ekonom ser.' },
  { id: '2026-11-12-ratta-pass', datum: '2026-11-12', roller: ['ekonom', 'admin'], modul: 'ekonomi',
    titel: '✏️ Rätta och radera pass i Ekonomi',
    text: 'I Ekonomi → Passen: tryck ✏️ på ett pass för att ändra datum, tid, plats eller anteckning. 🗑 Radera flyttar passet till bladet "Raderade pass". Fakturerade pass är låsta.' },
  { id: '2026-11-12-storlek-varnar', datum: '2026-11-12', roller: ['admin'], modul: 'sno',
    titel: '⚠️ Storleken varnar i stället för att stoppa',
    text: 'I Snöplaneringen går det nu att lägga en stor traktor i ett litet hål – appen varnar, fastigheten får 💪 och du kan trycka Ångra. Saknas storlek läggs traktorn ut med en påminnelse.' },
  { id: '2026-11-07-mejla-inloggning', datum: '2026-11-07', roller: ['admin'],
    titel: '📧 Mejla inloggningen',
    text: 'På 👥 Personal → tryck på en person → 📧 Mejla inloggningen. Appen mejlar personens inloggningslänk – inget SMS skickas.' },
  { id: '2026-11-07-driftstopp-forare', datum: '2026-11-07', roller: ['forare', 'handskottare', 'ue'], modul: 'sno',
    titel: '⚠️ Traktorn står? Tryck i Snöjour',
    text: 'I Snöjour: ⚠️ Traktorn står → välj vad som hänt och när du är igång igen. Arbetsledningen får ett SMS. Får du en fastighet från någon annan står det 🆕 på kortet – tryck 👍 Uppfattat.' },
  { id: '2026-11-07-driftstopp-admin', datum: '2026-11-07', roller: ['admin'], modul: 'sno',
    titel: '🔧 Traktor som står – och ❄️ Snöläget',
    text: 'När en förare trycker ⚠️ Traktorn står får alla admin SMS. Välj ⏳ Vänta, 🔁 en annan tar hela rundan eller 🧩 fördela – även i telefonen (Snö → traktorlistan). På iPad visar ❄️ Snöläget kartan med lampor per kommundel under snöfallet.' },
  { id: '2026-11-07-knappmeny', datum: '2026-11-07', roller: ['admin'],
    titel: '🧭 Knappmeny på startsidan – personer på Personal-sidan',
    text: 'På iPad och dator finns alla sidor i en knappmeny till höger. Menyn som fälldes ut till vänster är borta. Ny person, välkomstpaket, 🏁 QR och 🔑 Spärra & ny länk finns nu på 👥 Personal. Under snösäsongen kommer snöknapparna först.' },
  { id: '2026-11-07-krav', datum: '2026-11-07', roller: ['admin'],
    titel: '📱 Lägsta krav: iOS 16.2',
    text: 'På äldre telefoner (före iPhone 8 / iOS 16.2) visar appen nu "Telefonen behöver uppdateras" i stället för att fungera halvbra. Kundernas offertlänkar påverkas inte. Se Bruksanvisning → Vilka telefoner fungerar?' },
  { id: '2026-11-07-renare', datum: '2026-11-07', roller: ['forare', 'handskottare', 'ue', 'ekonom', 'admin'],
    titel: '🧹 Lugnare startsida och enhetliga knappar',
    text: 'Packlistan bockas en gång per dag (sedan står det ✅ Packat). "Ansluten" syns bara när det saknas täckning. Alla knappar ser likadana ut i hela appen: fylld blå = gör det här, grön = Starta/Klar, blåtonad = vald.' },
  { id: '2026-11-07-ue-orgnr', datum: '2026-11-07', roller: ['admin'],
    titel: '🔍 Hämta UE-företag från Bolagsverket',
    text: 'I 🤝 UE: skriv org.nr och tryck 🔍 Hämta så fylls namn och adress i. I företagskortet finns nu ☐ F-skatt kontrollerad – 🔎 Kolla F-skatt öppnar Skatteverket med org.nr kopierat.' },
  { id: '2026-11-07-lage', datum: '2026-11-07', roller: ['forare', 'handskottare', 'ue', 'ekonom', 'admin'],
    titel: '🌓 Läget väljs på startsidan',
    text: 'Knappen Auto/Ljust/Mörkt/Natt finns inte längre på varje sida. Välj läge längst ner på startsidan (Läge) – det gäller alla sidor. Admin på telefon: även under Mer.' },
  { id: '2026-11-07-kartkalibrering', datum: '2026-11-07', roller: ['admin'], modul: 'sno',
    titel: '📌 Kartkalibrering är en egen modul',
    text: 'Att passa in kundkartor (📌 Passa in, ✋ Justera, 🤖 Föreslå punkter och 🤖 Granska) syns nu bara för den som fått modulen 📌 Kartkalibrering av SU. Utlagda kundkartor syns och går att rita mot som vanligt.' },
  { id: '2026-11-07-ue-vyn', datum: '2026-11-07', roller: ['admin'], modul: 'sno',
    titel: '🤝 UE – företag, avtal och kartor',
    text: 'Ny vy för allt om UE: företagsuppgifter, personer, traktorer och fastigheter. ☐ Avtal accepterat färgar företagets kulor. 📧 Skicka mejl med kartorna skickar kundkartorna som PDF till UE-ansvarig (från Klaryta, kopia till dig). Före avtal är kulorna grå men går att lägga ut.' },
  { id: '2026-11-07-ue-kartor', datum: '2026-11-07', roller: ['forare', 'handskottare', 'ue'], modul: 'sno',
    titel: '📄 Kundkartorna som PDF',
    text: 'I Snöjour: ⬇️ PDF på varje fastighet och 📄 Alla mina kartor för hela rundan. UE: innan avtalet är registrerat ser ni rundan och kartorna, men kan inte starta pass eller markera klart.' },
  { id: '2026-11-07-granska-ai', datum: '2026-11-07', roller: ['admin'], modul: 'kartor',
    titel: '🤖 Granska AI-inpassade kundkartor',
    text: 'Kartor som AI:n passat in har 🤖 i adresslistan. 🤖 Granska AI-inpassade (⋯ på kundkartans kort) går igenom dem en i taget: ✅ Stämmer, ✋ Justera, ⏭ Hoppa över eller ❌ Fel. Varje karta visar hur säker den är – 🟢 under 1 m mot kommunens hus, 🟡 1–2 m, 🟠 granska noga.' },
  { id: '2026-11-06-foresla-punkter', datum: '2026-11-06', roller: ['admin'], modul: 'kartor',
    titel: '🤖 Föreslå punkter för kundkartan',
    text: 'AI:n pekar ut gemensamma punkter i kundkartan och satelliten, appen räknar läget och godkänner bara om det stämmer inom 2 m. Kan köras för alla kartor som inte är utlagda (⋯ Mer). LandInfo-kartor som sparas mer än 3° vridna ger en varning.' },
  { id: '2026-11-06-passa-in-grannar', datum: '2026-11-06', roller: ['admin'], modul: 'kartor',
    titel: 'Passa in: grannarnas kartor döljs',
    text: 'När du passar in en kundkarta med 📌 döljs grannarnas kartor, så att du inte råkar pricka på fel karta. De visas igen när du är klar.' },
  { id: '2026-11-06-vaderval', datum: '2026-11-06', roller: ['forare', 'handskottare', 'ue', 'admin'], modul: 'sno',
    titel: 'Välj vilka vädermätare du vill ha',
    text: 'Längst ner på startsidan under Väder: slå av eller på 🚜 Plogometern och 🪣 Sandometern. Den du stänger av syns inte och ger inga notiser.' },
  { id: '2026-11-06-guide', datum: '2026-11-06', roller: ['forare', 'handskottare', 'ue', 'ekonom', 'admin'],
    titel: 'Bruksanvisning för din roll',
    text: 'Tryck 📖 Bruksanvisning på startsidan. Här står alltid hur appen fungerar just nu, och vad som är nytt.' },
  { id: '2026-11-06-snoplanering', datum: '2026-11-06', roller: ['admin'], modul: 'sno',
    titel: 'Snöplaneringen är ny',
    text: 'Tavlan ser ut som Radarn: traktorremsan överst, kulpåsen till vänster och fastigheterna som kort. Fastigheter och traktorer ändras under ⚙️ Register.' },
  { id: '2026-11-05-snojour', datum: '2026-11-05', roller: ['forare', 'handskottare', 'ue', 'admin'], modul: 'sno',
    titel: 'Snöjour visar dina fastigheter',
    text: 'Du ser fastigheterna där din kula ligger, närmast först. Tryck ✅ Klar på varje fastighet när du är färdig. Slingorna finns inte längre.' }
];

// Vilken bruksanvisning gäller den som är inloggad på enheten?
window.lpvGuideRoll = function () {
  try {
    const g = localStorage.getItem('lpv_guide_roll'); // från servern (me) – känner även igen handskottare
    if (['forare', 'handskottare', 'ue', 'ekonom', 'admin'].indexOf(g) !== -1) return g;
    if (localStorage.getItem('lpv_is_admin') === 'true') return 'admin';
    const r = (localStorage.getItem('lpv_role') || '').toLowerCase();
    if (r === 'ue') return 'ue';
    if (r === 'ekonom') return 'ekonom';
    if (r === 'handskottare') return 'handskottare';
  } catch (e) { /* privat läge */ }
  return 'forare';
};

// Startsidan: visa det senaste nya för min roll en gång (tills man trycker på det eller ✕)
(function () {
  if (!/(^|\/)(index\.html)?$/.test(location.pathname) || /[?&](offert|ata|dator)=/.test(location.search)) return;
  let seen = '';
  try { seen = localStorage.getItem('lpv_nytt_sett') || ''; } catch (e) { return; }
  const roll = window.lpvGuideRoll();
  const modOk = (n) => !n.modul || !window.lpvModuleOn || window.lpvModuleOn(n.modul);
  const mine = window.LPV_NYHETER.filter(n => n.roller.indexOf(roll) !== -1 && modOk(n));
  if (!mine.length) return;
  const latest = mine[0];
  const markSeen = () => { try { localStorage.setItem('lpv_nytt_sett', latest.datum + '|' + latest.id); } catch (e) { /* privat läge */ } };
  // Första gången på enheten: visa bara det senaste, inte hela historiken
  const lastId = seen.split('|')[1] || '';
  if (lastId === latest.id) return;
  const show = () => {
    const bar = document.createElement('div');
    bar.id = 'lpv-nytt';
    bar.setAttribute('role', 'status');
    bar.style.cssText = 'margin:0 0 12px;' +
      'display:flex;gap:10px;align-items:center;padding:12px 14px;border-radius:16px;background:var(--t-panel,#fff);color:var(--t-text,#071d33);' +
      'border:1px solid var(--t-line,rgba(0,0,0,.15));box-shadow:var(--t-shadow,0 6px 20px rgba(0,0,0,.15));font:15px/1.35 var(--t-font,system-ui)';
    const esc = (t) => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    bar.innerHTML = '<a href="guide.html?roll=' + roll + '#nytt" style="flex:1;color:inherit;text-decoration:none"><b>📖 Nytt: ' + esc(latest.titel) + '</b><br>' +
      '<span style="font-size:13px;opacity:.75">Tryck för att läsa mer</span></a>' +
      '<button type="button" aria-label="Stäng" style="border:0;background:none;color:inherit;font-size:20px;padding:4px 6px;cursor:pointer">✕</button>';
    bar.querySelector('a').addEventListener('click', markSeen);
    bar.querySelector('button').addEventListener('click', () => { markSeen(); bar.remove(); });
    // Överst i innehållet (under rubriken) – aldrig ovanpå huvudknappen
    const head = document.querySelector('.app-header');
    if (head) head.insertAdjacentElement('afterend', bar); else document.body.prepend(bar);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', show); else show();
})();
