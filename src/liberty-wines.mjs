// Wine list published at https://www.lollihotel.it/menu-ristorante-liberty-hotel-lolli-sanremo-3/#menu
export const libertyWines = {
  red: [
    {
      region: 'piedmont',
      wines: [
        { name: 'Barbera del Monferrato', producer: 'La Sgargina', price: 18 },
        { name: 'Dolcetto del Monferrato', producer: 'Altefrange', price: 18 },
        { name: 'Nebbiolo Langhe', producer: 'Botto', price: 22 },
        { name: 'Barbaresco', producer: 'Cascina delle Rose', price: 49 },
        { name: 'Barolo', producer: 'Ca’ Bianca', price: 38 },
        { name: 'Sito Moresco Langhe (Nebbiolo, Merlot, Cab. Sauv.)', producer: 'Gaja', price: 57 },
      ],
    },
    {
      region: 'liguria',
      wines: [
        { name: 'Rossese di Dolceacqua', producer: 'Enrico Dario', price: 20 },
        { name: 'Rossese di Dolceacqua', producer: 'Enrico Dario', volume: 325, price: 12 },
        { name: 'Rossese di Dolceacqua Superiore', producer: 'Tenuta Anfosso', price: 24 },
        { name: 'Rossese di Dolceacqua Superiore', producer: 'Tenuta Anfosso', volume: 325, price: 14 },
      ],
    },
    {
      region: 'lombardy',
      wines: [{ name: 'Bonarda Oltrepò Pavese', producer: 'La Sgarbina', price: 18 }],
    },
    {
      region: 'trentino',
      wines: [
        { name: 'Cabernet Sauvignon – biologico', producer: 'Cantina di Toblino', price: 18 },
        { name: 'Pinot Nero – biologico', producer: 'Cantina di Toblino', price: 18 },
      ],
    },
    {
      region: 'veneto',
      wines: [
        { name: 'Bardolino', producer: 'Sartori', price: 18 },
        { name: 'Bardolino', producer: 'Giarola', volume: 325, price: 10 },
        { name: 'Amarone della Valpolicella', producer: 'Collezione Bertani', price: 43 },
      ],
    },
    {
      region: 'friuli',
      wines: [{ name: 'Merlot – biologico', producer: 'Montalbano', price: 18 }],
    },
    {
      region: 'emiliaRomagna',
      wines: [
        { name: 'Lambrusco di Sorbara amabile', producer: 'Contessa Matilde', price: 17 },
        { name: 'Lambrusco di Sorbara secco', producer: 'Contessa Matilde', price: 17 },
      ],
    },
    {
      region: 'tuscany',
      wines: [
        { name: 'Chianti', producer: 'San Lorenzo', price: 19 },
        { name: 'Chianti', producer: 'San Lorenzo', volume: 325, price: 11 },
        { name: 'Chianti Santa Cristina', producer: 'Antinori', price: 22 },
        { name: 'Chianti Ruffina I Domi – biologico', producer: 'I Veroni', price: 19 },
        { name: 'Brunello di Montalcino', producer: 'Col d’Orcia', price: 42 },
        { name: 'Morellino di Scansano', producer: 'Le Pupille', price: 18 },
      ],
    },
    {
      region: 'apulia',
      wines: [{ name: 'Primitivo di Manduria Felline', producer: 'Racemi', price: 19 }],
    },
    {
      region: 'sicily',
      wines: [
        { name: 'Nero d’Avola', producer: 'Terre Siciliane', price: 18 },
        // The published producer column reads “Syrah”.
        { name: 'Planeta Syrah Maroccoli', producer: 'Syrah', price: 40 },
      ],
    },
  ],
  white: [
    {
      region: 'piedmont',
      wines: [
        { name: 'Arneis Langhe Blange – biologico', producer: 'Ceretto', price: 29 },
        { name: 'Cortese Demeter – biodinamico senza solfiti', producer: 'Nuova Cappelletta', price: 18 },
        { name: 'Gavi di Gavi Minaia', producer: 'Nicola Bergaglio', price: 20 },
      ],
    },
    {
      region: 'liguria',
      wines: [
        { name: 'Pigato', producer: 'Enrico Dario', price: 20 },
        { name: 'Pigato', producer: 'Enrico Dario', volume: 325, price: 12 },
        { name: 'Vermentino', producer: 'Enrico Dario', price: 20 },
        { name: 'Vermentino', producer: 'Enrico Dario', volume: 325, price: 12 },
      ],
    },
    {
      region: 'lombardy',
      wines: [{ name: 'Pinot Grigio frizzante', producer: 'La Sgarbina', price: 18 }],
    },
    {
      region: 'trentino',
      wines: [
        { name: 'Gewürztraminer – biologico', producer: 'Cantina Toblino', price: 20 },
        { name: 'Müller Thurgau', producer: 'Santa Margherita', price: 18 },
      ],
    },
    {
      region: 'friuli',
      wines: [
        { name: 'Pinot Grigio fermo', producer: 'La Sgarbina', price: 18 },
        { name: 'Ribolla Gialla Collio', producer: 'Cormons', price: 20 },
        { name: 'Sauvignon', producer: 'Jermann', price: 28 },
        // The hotel lists this Soave under Friuli Venezia Giulia.
        { name: 'Soave', volume: 325, price: 12 },
      ],
    },
    {
      region: 'campania',
      wines: [{ name: 'Greco di Tufo', producer: 'Feudi di San Gregorio', price: 24 }],
    },
    {
      region: 'sicily',
      wines: [
        { name: 'Anthilia', producer: 'Donna Fugata', volume: 325, price: 12 },
        { name: 'Grecanico Gerundio – senza solfiti', producer: 'Tasca d’Almerita', price: 19 },
      ],
    },
  ],
  rose: [
    {
      region: 'provence',
      wines: [
        { name: 'Secret of Pink (Grenache Noir 100%) – biologico', producer: 'Domaine de Quincandon', price: 20 },
      ],
    },
    {
      region: 'liguria',
      wines: [{ name: 'Ormeasco di Pornassio Sciac-Tra’', producer: 'Cascina Nirasca', price: 20 }],
    },
  ],
  sparklingWhite: [
    {
      region: 'france',
      wines: [{ name: 'Champagne Brut', producer: 'Veuve Clicquot', price: 57 }],
    },
    {
      region: 'lombardy',
      wines: [
        { name: 'Franciacorta Alma Gran Cuvée Brut', producer: 'Bellavista', price: 48 },
        { name: 'Franciacorta Cuvée Prestige Brut', producer: 'Ca’ del Bosco', price: 48 },
        { name: 'Franciacorta Cuvée Brut', producer: 'Marchese Antinori', price: 28 },
      ],
    },
    {
      region: 'veneto',
      wines: [
        { name: 'Prosecco Superiore di Valdobbiadene Brut', producer: 'Santa Margherita', price: 20 },
        { name: 'Prosecco Superiore di Valdobbiadene Extra Dry', producer: 'Le Bertole', price: 20 },
      ],
    },
  ],
  sparklingRose: [
    {
      region: 'liguria',
      wines: [{ name: 'Rosé N.1 (Vermentino e Ciliegiolo)', producer: 'Lunae', price: 22 }],
    },
  ],
  dessert: [
    {
      region: 'piedmont',
      wines: [
        // The hotel lists this Passito di Pantelleria under Piemonte.
        { name: 'Passito di Pantelleria', volume: 500, price: 18 },
        { name: 'Moscato d’Asti', price: 15 },
      ],
    },
  ],
};
