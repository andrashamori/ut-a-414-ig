// Az induláshoz tartozó értesítések, változatonként, és az összes értesítés leírása.
export const ALAP = { holnap: 'B', indul: 'B', elsonap: 'A' }; // ha nem választottál mást a Műhelyben
export const PUSH = {
  holnap: { A: ['Holnap kezdünk', 'Megvan a névsor. Mindenki számít rád.'], B: ['Holnap kezdünk', 'Egy kötélen vagytok. Nézd meg, kivel.'], C: ['Holnap kezdünk', 'Éjfélkor indul. Már csak pár óra.'], D: ['Holnap kezdünk', 'Utolsó este a táborban. Gyere a tűzhöz.'] },
  indul: { A: ['Ma indul', '50 vár. Ezt te ígérted magadnak.'], B: ['Ma indul', '50 vár. Légy az az egy a százból.'], C: ['Ma indul', '50 vár. Írd alá, és kezdd el.'], D: ['Ma indul', '50 vár. Az első lépés a legkisebb.'] },
  elsonap: { A: ['Szép volt, csapat', 'Közösen megtettétek az első lépést.'], B: ['Szép volt, csapat', 'Bezárult az első kör. Mindenki megvan.'], C: ['Szép volt, csapat', 'Egy nap megvan a 365-ből.'], D: ['Szép volt, csapat', 'Mindenki befutott. Nézd meg, ki mikor.'] },
};
/** Minden értesítés: k = kulcs, mikor, kinek, cím, szöveg, hányszor. A Műhelyben magadnak kipróbálhatod őket. */
export const ERT = [
  ['holnap', 'Indulás', 'December 31., 16:00', 'Mindenkinek', 'Holnap kezdünk', 'Egy kötélen vagytok. Nézd meg, kivel.', 'Egyszer'],
  ['indul', 'Indulás', 'Január 1., 8:00', 'Mindenkinek', 'Ma indul', '50 vár. Légy az az egy a százból.', 'Egyszer'],
  ['elsonap', 'Indulás', 'Január 1., amikor az utolsó ember is kész', 'Mindenkinek', 'Szép volt, csapat', 'Közösen megtettétek az első lépést.', 'Egyszer'],
  ['r0', 'Emlékeztető', '13:00, ha még semmit nem írtál be', 'Csak neked', 'Van fél perced?', 'Tíz darab, és elindult a mai nap.', 'Nagyjából háromnaponta'],
  ['r1', 'Emlékeztető', 'Az általad választott órában (alapból 18:00), ha nem végeztél', 'Csak neked', 'Még 34 van hátra', '6 órád van. Kezdd el egy kis sorozattal.', 'Naponta legfeljebb egyszer'],
  ['r2', 'Emlékeztető', '21:00, ha még mindig nem végeztél', 'Csak neked', 'Meredek az út: még 34', 'Három sorozat, egyenként 12. Éjfélig megvan.', 'Naponta legfeljebb egyszer'],
  ['elso', 'Csapat', 'Amikor aznap az első ember végez', 'Aki még nem végzett', 'Koni megcsinálta a mait', 'Ő az első ma. Neked még 80 van hátra.', 'Naponta egyszer'],
  ['utolso', 'Csapat', 'Amikor már csak egy ember hiányzik', 'Csak neki', 'Már csak te hiányzol', 'Mindenki más megvan. Neked még 20 van hátra.', 'Naponta legfeljebb egyszer'],
  ['kotel', 'Csapat', 'Amikor aznap mindenki végzett', 'Mindenkinek, kivéve aki utoljára végzett', 'Ma is tart a kötél', 'Mindenki megcsinálta a mait.', 'Naponta egyszer'],
  ['level', 'Levél', 'Állomásnapon, amikor mindenki végzett', 'Mindenkinek, kivéve aki utoljára végzett', 'Kinyílt a közös levél', 'Mindenki megérkezett az állomásra. Nyissátok meg.', 'Hetente nagyjából egyszer'],
  ['lap', 'Játék', 'Hétfő 8:00', 'Mindenkinek', 'Új hét, új lap', 'Húzd ki a heti próbádat.', 'Hetente egyszer'],
  ['rejt', 'Játék', 'A hónap 10. és 24. napján, 8:00', 'Mindenkinek', 'Valami van a ködben', 'Rejtett próba vár a hegyen. Éjfélig a tiéd lehet.', 'Havonta kétszer'],
  ['poke', 'Játék', 'Ha valaki megbök', 'Akit megböktek', 'Dani megbökött', 'Még 34. Akármi van.', 'Egy embertől naponta egyszer'],
  ['duel', 'Játék', 'Ha kihívnak, vagy válaszolnak a kihívásodra', 'A két párbajozónak', 'Dani kihívott', 'Ki nyom 40-et egyben? Nézd meg, és döntsd el.', 'Ahányszor kihívnak'],
  ['chat', 'Beszélgetés', 'Új üzenet vagy megosztás', 'Mindenki másnak', 'Dani', 'Hidegben, a garázsban, de megvan.', 'Minden üzenetnél'],
  ['miss', 'Elszakadás', 'Másnap 12:00, ha egy nap kimaradt', 'Neked és a csapatnak is', 'Itt elszakadt', 'Nyisd meg az appot. Van valami, amit látnod kell.', 'Elszakadásonként egyszer'],
  ['terv', 'Elszakadás', 'A visszaút alatt, az általad vállalt órában', 'Csak neked', 'Ezt ígérted magadnak', 'Ma 16 darab pótlás is jár a kötélhez.', 'Naponta, 3–7 napig'],
  ['vissza', 'Elszakadás', 'Másnap 12:00, ha a visszaút sikerült', 'Mindenkinek', 'Koni visszaért', 'Újra együtt a kötélen.', 'Visszatérésenként egyszer'],
  ['uj', 'Csapat', 'Ha új tag csatlakozik', 'Mindenki másnak', 'Zsuzsa kötélre lépett', 'Eggyel többen vagytok.', 'Tagonként egyszer'],
];
