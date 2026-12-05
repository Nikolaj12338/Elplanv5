/*
  SYMBOLER I ELPLAN
  =================
  Her kan du rette, fjerne eller tilføje symboler uden at røre resten af appen.
  Gem filen, læg den på GitHub i stedet for den gamle, og skift VERSION i sw.js (fx til 'elplan-v3').

  Hvert symbol er en liste af tegnekommandoer i et koordinatsystem, hvor
  (0,0) er midten, x går mod højre, y går NED, og en cirkel med radius 1 er "normalstørrelse".
  Symbolet tegnes med "op" = oppe i retning y negativ. Typisk peger væg-stikket mod væggen i toppen.

  k      unikt navn (bogstaver, ingen mellemrum). Skift det ikke på et symbol, du allerede bruger på tegninger.
  n      navnet, der vises i appen
  g      gruppe: 'Stik', 'Afbryder', 'Lys' eller 'Andet'. Du kan opfinde en ny gruppe.
  ops    tegnekommandoer:

  ['c', x, y, r, 1]            cirkel. Sidste tal 1 = hvid fyld, 0 = kun streg
  ['l', x1, y1, x2, y2]        linje
  ['r', x, y, bredde, højde]   rektangel (hvid fyld)
  ['half', x, y, r]            udfyldt nederste halvdel af en cirkel
  ['dot', x, y, r]             udfyldt prik
  ['x', r]                     kryds i en cirkel med radius r
  ['t', 'TEKST', x, y, højde]  tekst (højde 1 = cirkelradius)
  ['poly', [[x,y],[x,y],...], f]   polygon. f: 1 = udfyldt, 'paper' = hvid fyld med streg, 0 = kun streg
  ['blades', antal, x0, y0, cx, cy, x1, y1]   buede vinger (til ventilator)

  Tip: Du kan også tilføje helt egne symboler direkte i appen (Fil > Symboler > Tilføj fra billede),
  fx dem fra jeres firmas symbolbibliotek. Så skal du ikke redigere noget her.
*/
window.ELPLAN_SYMBOLS = [
  { k: 'stik', n: 'Stikkontakt', g: 'Stik', ops: [['c', 0, 0, .7, 1], ['half', 0, 0, .7], ['l', 0, -.7, 0, -1.25], ['l', -.55, -1.25, .55, -1.25]] },
  { k: 'stik2', n: 'Dobbelt stik', g: 'Stik', ops: [['c', -.55, 0, .5, 1], ['half', -.55, 0, .5], ['l', -.55, -.5, -.55, -.95], ['c', .55, 0, .5, 1], ['half', .55, 0, .5], ['l', .55, -.5, .55, -.95], ['l', -1.1, -.95, 1.1, -.95]] },
  { k: 'kraft', n: 'Kraftstik 3F', g: 'Stik', ops: [['c', 0, 0, .7, 1], ['half', 0, 0, .7], ['l', 0, -.7, 0, -1.45], ['l', -.3, -.95, .3, -.95], ['l', -.3, -1.12, .3, -1.12], ['l', -.3, -1.29, .3, -1.29]] },
  { k: 'afb', n: 'Afbryder', g: 'Afbryder', ops: [['c', 0, 0, .5, 1], ['l', 0, -.5, 0, -1.35], ['l', 0, -1.15, .5, -1.15]] },
  { k: 'serie', n: 'Serieafbr.', g: 'Afbryder', ops: [['c', 0, 0, .5, 1], ['l', 0, -.5, 0, -1.4], ['l', 0, -.95, .5, -.95], ['l', 0, -1.25, .5, -1.25]] },
  { k: 'veks', n: 'Vekselafbr.', g: 'Afbryder', ops: [['c', 0, 0, .5, 1], ['l', 0, -.5, 0, -1.35], ['l', -.5, -1.15, .5, -1.15]] },
  { k: 'kryds', n: 'Krydsafbr.', g: 'Afbryder', ops: [['c', 0, 0, .5, 1], ['l', 0, -.5, 0, -1.4], ['l', -.5, -.95, .5, -.95], ['l', -.5, -1.25, .5, -1.25]] },
  { k: 'dim', n: 'Dimmer', g: 'Afbryder', ops: [['c', 0, 0, .55, 1], ['poly', [[-.3, .25], [.3, .25], [0, -.28]], 1], ['l', 0, -.55, 0, -1.35], ['l', 0, -1.15, .5, -1.15]] },
  { k: 'tryk', n: 'Trykknap', g: 'Afbryder', ops: [['c', 0, 0, .55, 1], ['dot', 0, 0, .2], ['l', 0, -.55, 0, -1.2]] },
  { k: 'loft', n: 'Loftudtag', g: 'Lys', ops: [['c', 0, 0, .9, 1], ['x', .9]] },
  { k: 'vaeg', n: 'Vægudtag', g: 'Lys', ops: [['c', 0, 0, .75, 1], ['x', .75], ['l', -1, -.95, 1, -.95]] },
  { k: 'spot', n: 'Spot', g: 'Lys', ops: [['c', 0, 0, .9, 1], ['c', 0, 0, .42, 0], ['l', .297, .297, .636, .636], ['l', -.297, .297, -.636, .636], ['l', -.297, -.297, -.636, -.636], ['l', .297, -.297, .636, -.636]] },
  { k: 'arm', n: 'Armatur', g: 'Lys', ops: [['r', -1.3, -.4, 2.6, .8], ['l', -1.3, 0, 1.3, 0]] },
  { k: 'tavle', n: 'Tavle', g: 'Andet', ops: [['r', -1.1, -.75, 2.2, 1.5], ['poly', [[-1.1, -.75], [-1.1, .75], [1.1, .75]], 1]] },
  { k: 'dose', n: 'Samledåse', g: 'Andet', ops: [['r', -.65, -.65, 1.3, 1.3], ['dot', 0, 0, .2]] },
  { k: 'data', n: 'Datastik', g: 'Andet', ops: [['poly', [[0, -.9], [.95, .7], [-.95, .7]], 'paper'], ['l', 0, .7, 0, 1.3]] },
  { k: 'rog', n: 'Røgalarm', g: 'Andet', ops: [['c', 0, 0, .9, 1], ['t', 'R', 0, .05, 1.2]] },
  { k: 'pir', n: 'Sensor', g: 'Andet', ops: [['c', 0, 0, .95, 1], ['t', 'PIR', 0, .05, .55]] },
  { k: 'term', n: 'Termostat', g: 'Andet', ops: [['c', 0, 0, .9, 1], ['t', 'T', 0, .05, 1.2]] },
  { k: 'vent', n: 'Ventilator', g: 'Andet', ops: [['c', 0, 0, .9, 1], ['blades', 3, 0, 0, .5, -.1, .55, -.7]] },
  { k: 'vp', n: 'Varmepumpe', g: 'Andet', ops: [['r', -1.2, -.7, 2.4, 1.4], ['t', 'VP', 0, .05, .85]] },
  { k: 'lader', n: 'Ladestander', g: 'Andet', ops: [['r', -1.2, -.7, 2.4, 1.4], ['t', 'EV', 0, .05, .85]] }
];
