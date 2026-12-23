// =====================================================
// CLUB RECIPES, transcribed from the handwritten logs.
//
// Everything in quotes here is shown on the live site.
//
// malt:  [name, pounds, amount as written, layer color]
// hops:  [name, amount, when, minutes left in the boil]
//        minutes: a number (0 = end of boil), 'steep',
//        'dry', or null when there is no set time
// steps: scene is one of grain, mash, boil, ferment, dry,
//        chill, pack. "why" is optional and replaces the
//        shared explanation for that scene.
// =====================================================
const RECIPES = [
    {
        id: 'stout',
        name: 'Hufford Stout',
        group: 'hufford',
        style: 'Stout',
        award: 'First place, Stout, 1985 National Homebrew Competition, Boulder, Colorado',
        brewed: 'September 8, 1984',
        beer: '#1c0f08',
        stats: [['Batch', '10 gal'], ['Starting gravity', '1.060'], ['Mash', '65 min'], ['Boil', '1 hour']],
        malt: [
            ['American 2-row', 22, '22 lb', '#e3bb6a'],
            ['Crystal', 2, '2 lb', '#b4551a'],
            ['Roasted grain', 1, '1 lb', '#4a2412'],
            ['Chocolate', 1, '1 lb', '#5f3218'],
            ['Black patent', 1, '1 lb', '#1f120b'],
            ['Flaked grain', 0.5, '0.5 lb', '#f3e2b4']
        ],
        hops: [
            ['Northern Brewer, fresh whole hops', '4.5 oz', '1 hour boil', 60],
            ['Cluster leaf, carboy 1', '1 oz', 'Dry hop', 'dry'],
            ['Northern Brewer leaf, carboy 2 (the winner)', '1 oz', 'Dry hop', 'dry']
        ],
        yeast: [['Williams Stout and Beer dry yeast, from a starter', '']],
        extras: [['Corn sugar for priming, split between the two carboys', '1¾ cups']],
        method: 'Mash all 27.5 lb of grain for 65 minutes. Boil for one hour with 4.5 oz of fresh whole Northern Brewer and no aroma hops at all. Split the wort between two carboys, pitch the yeast starter and ferment at 60°F. After 11 days in primary, rack to secondary at 40°F and dry hop: 1 oz of Cluster leaf in carboy 1, 1 oz of Northern Brewer leaf in carboy 2. Twelve days later, prime with 1¾ cups of corn sugar divided between the two carboys, and bottle. Carboy 2 is the one that won.',
        pdf: 'hufford-recipes.pdf', pdfPage: 1, scans: ['hufford-1'],
        carboys: ['1', '2'],
        steps: [
            { scene: 'grain', title: 'Weigh out the grain', text: 'Crush 22 lb of American 2-row, then the five specialty grains. Three of them are very dark: roasted, chocolate and black patent, a pound of each.' },
            { scene: 'mash', title: 'Mash for 65 minutes', text: 'Hold the grain and hot water together for 65 minutes, then drain and rinse the sweet wort into the kettle. Somewhere between 150 and 156°F suits most ales.', minutes: 65, temp: '150 to 156°F', level: 153, suggested: true },
            { scene: 'boil', title: 'One hop, one hour', text: 'All 4.5 oz of Northern Brewer go in at the start of a one-hour boil. Use the freshest whole hops you can find, and skip the aroma additions.' },
            { scene: 'ferment', title: 'Ferment cool', text: 'Split the wort between two carboys, pitch the starter and hold them at 60°F for 11 days.', temp: '60°F', days: '11 days' },
            { scene: 'dry', title: 'Rack, chill and dry hop', text: 'Move the beer to secondary at 40°F. Carboy 1 gets 1 oz of Cluster leaf. Carboy 2 gets 1 oz of Northern Brewer leaf, and that is the one that won.', temp: '40°F', days: '12 days' },
            { scene: 'pack', title: 'Prime and bottle', text: 'Split 1¾ cups of corn sugar between the two carboys, just under a cup each, and bottle.', sugar: true }
        ],
        quiz: [
            { q: 'What was different about the winning carboy?', options: ['It fermented warmer', 'It was dry hopped with Northern Brewer', 'It had no dry hops'], answer: 1, why: 'Both carboys held the same wort. Carboy 2 got Northern Brewer leaf, carboy 1 got Cluster.' },
            { q: 'When do the boil hops go in?', options: ['At the start', 'Halfway through', 'In the last five minutes'], answer: 0, why: 'All 4.5 oz boil for the full hour, which is all about bitterness.' }
        ]
    },
    {
        id: 'strong-ale',
        name: 'Hufford Strong Ale',
        group: 'hufford',
        style: 'Strong ale',
        award: 'Best of Class, Strong Ale, 1988 California State Fair',
        brewed: 'December 5, 1987',
        beer: '#8a3512',
        stats: [['Batch', '10 gal'], ['Starting gravity', '1.071'], ['Final gravity', '1.0135'], ['Alcohol', 'about 7.5%']],
        malt: [
            ['Canadian pale', 26, '26 lb', '#e3bb6a'],
            ['Canadian crystal', 6, '6 lb', '#b4551a']
        ],
        hops: [
            ['Northern Brewer leaf', '3 oz', 'Boil', null],
            ['Cascade leaf', '2¼ oz', 'Boil', null],
            ['Northern Brewer pellets, in each carboy', '1 handful', 'Dry hop', 'dry']
        ],
        yeast: [['Edme ale yeast', 'Carboy 1'], ['Red Star lager yeast', 'Carboy 2']],
        extras: [],
        method: 'Bob calls this one "Celebration ale turned strong ale". Mash 26 lb of Canadian pale malt with 6 lb of Canadian crystal. Boil with 3 oz of Northern Brewer leaf and 2¼ oz of Cascade leaf. Starting gravity is 1.071. Split the batch between two carboys and pitch Edme ale yeast in one and Red Star lager yeast in the other. Dry hop each carboy with a handful of Northern Brewer pellets. It finished at 1.0135.',
        pdf: 'hufford-recipes.pdf', pdfPage: 2, scans: ['hufford-2'],
        carboys: ['1', '2'],
        steps: [
            { scene: 'grain', title: 'Weigh out two malts', text: 'Crush 26 lb of Canadian pale and 6 lb of Canadian crystal. Nearly a fifth of the grain is crystal, which is a lot, and it gives this beer its body and caramel.' },
            { scene: 'mash', title: 'Mash', text: 'Bob leaves the mash up to you. An hour somewhere between 150 and 156°F suits most ales and lagers.', minutes: 60, temp: '150 to 156°F', level: 153, suggested: true },
            { scene: 'boil', title: 'Boil with two hops', text: 'Use 3 oz of Northern Brewer leaf and 2¼ oz of Cascade leaf.' },
            { scene: 'ferment', title: 'Split it between two yeasts', text: 'Carboy 1 gets Edme ale yeast, carboy 2 gets Red Star lager yeast. It is the same wort, so any difference you taste comes from the yeast.', readings: [['Start', 1071], ['Finish', 1013.5]] },
            { scene: 'dry', title: 'Dry hop by the handful', text: 'Drop one handful of Northern Brewer pellets into each carboy. No scale needed.' },
            { scene: 'pack', title: 'Package it', text: 'Final gravity is 1.0135, for about 7.5% alcohol. Bottle it or keg it, whichever you prefer.', why: 'At this strength a beer usually improves with some time in the bottle, so hide a few.' }
        ],
        quiz: [
            { q: 'Why put different yeast in each carboy?', options: ['To ferment faster', 'To compare them on the same wort', 'To use less sugar'], answer: 1, why: 'Everything else is identical, so a split batch shows you exactly what the yeast does.' },
            { q: 'The beer fell from 1.071 to 1.0135. What does that tell you?', options: ['How bitter it is', 'How dark it is', 'How much alcohol it has'], answer: 2, why: 'The drop in gravity is sugar that became alcohol, about 7.5% here.' }
        ]
    },
    {
        id: 'brown-ale',
        name: 'Hufford Brown Ale',
        group: 'hufford',
        style: 'Brown ale',
        award: 'Best of Class, Brown Ale, 1988 California State Fair',
        brewed: 'November 15, 1986',
        beer: '#5e2a10',
        stats: [['Batch', '10 gal'], ['Starting gravity', '1.0535'], ['Final gravity', '1.027 and 1.0215'], ['Alcohol', 'about 3.5% and 4.2%']],
        malt: [
            ['Williams pale', 18, '18 lb', '#e3bb6a'],
            ['Dark crystal', 3, '3 lb', '#8a3512']
        ],
        hops: [['Freshops 1985 Cascade leaf', '3 oz', 'Boil', null]],
        yeast: [['Williams English, one 4 g packet', 'Carboy 1'], ['Red Star Ale', 'Carboy 2']],
        extras: [['Williams gypsum, in the boil', '4 tsp'], ['Corn sugar for priming, in each carboy', '¾ cup']],
        method: 'Mash 18 lb of Williams pale malt with 3 lb of dark crystal. Boil with 4 teaspoons of gypsum and 3 oz of Cascade leaf. Starting gravity is 1.0535. Split between two carboys: one 4 g packet of Williams English in the first, Red Star Ale in the second. The Williams half finished at 1.027 and the Red Star half at 1.0215. Prime each carboy with ¾ cup of corn sugar and bottle.',
        pdf: 'hufford-recipes.pdf', pdfPage: 3, scans: ['hufford-3'],
        carboys: ['1', '2'],
        steps: [
            { scene: 'grain', title: 'Weigh out two malts', text: 'Crush 18 lb of pale malt and 3 lb of dark crystal. All of the brown color comes from that dark crystal.' },
            { scene: 'mash', title: 'Mash', text: 'Bob leaves the mash up to you. An hour somewhere between 150 and 156°F suits most ales and lagers.', minutes: 60, temp: '150 to 156°F', level: 153, suggested: true },
            { scene: 'boil', title: 'Boil with gypsum and Cascade', text: 'Stir in 4 teaspoons of gypsum and add 3 oz of Cascade leaf.', why: 'Gypsum is calcium sulfate. It makes hop bitterness taste crisper, which helps balance a sweet, malty beer.' },
            { scene: 'ferment', title: 'Split it between two yeasts', text: 'Carboy 1 gets one 4 g packet of Williams English. Carboy 2 gets Red Star Ale. The Williams half stopped at 1.027 and stayed sweeter, while the Red Star half went down to 1.0215.', readings: [['Start', 1053.5], ['Williams', 1027], ['Red Star', 1021.5]] },
            { scene: 'pack', title: 'Prime and bottle', text: 'Add ¾ cup of corn sugar to each carboy and bottle.', sugar: true }
        ],
        quiz: [
            { q: 'Which half of the batch finished sweeter?', options: ['Williams English, at 1.027', 'Red Star Ale, at 1.0215', 'They were the same'], answer: 0, why: 'A higher final gravity means more sugar was left behind.' },
            { q: 'What is the gypsum for?', options: ['Color', 'Making hop bitterness crisper', 'Feeding the yeast at bottling'], answer: 1, why: 'Gypsum adds sulfate to the water, which sharpens hop bitterness.' }
        ]
    },
    {
        id: 'dark-lager',
        name: 'Hufford Dark Lager',
        group: 'hufford',
        style: 'Dark lager',
        award: 'Best of Class, Dark Lager, 1988 California State Fair',
        brewed: 'March 8, 1987',
        beer: '#4b210e',
        stats: [['Batch', '5 gal'], ['Starting gravity', '1.036'], ['Final gravity', '1.013'], ['Alcohol', 'about 3%']],
        malt: [
            ['American 2-row', 8, '8 lb', '#e3bb6a'],
            ['Williams dark crystal', 1, '1 lb', '#8a3512'],
            ['Edme roasted', 0.125, '2 oz', '#1f120b']
        ],
        hops: [
            ['Saaz leaf', '¼ oz', 'Boil', null],
            ['Cascade leaf', '¼ oz', 'Boil', null],
            ['Willamette', '¼ oz', 'End of boil', 0],
            ['Hallertauer', '¼ oz', 'End of boil', 0]
        ],
        yeast: [['Red Star lager yeast', 'Two 7 g packets']],
        extras: [],
        method: 'Bob labeled this one "Michelob Dark". Mash 8 lb of American 2-row with 1 lb of dark crystal and just 2 oz of roasted grain. Boil with ¼ oz each of Saaz and Cascade leaf, then add ¼ oz each of Willamette and Hallertauer at the end of the boil. Starting gravity is 1.036. Pitch two 7 g packets of Red Star lager yeast into one carboy. It finished at 1.013. Move it to a 35°F refrigerator for three weeks before bottling.',
        pdf: 'hufford-recipes.pdf', pdfPage: 4, scans: ['hufford-4'],
        carboys: ['1'],
        steps: [
            { scene: 'grain', title: 'Weigh out the grain', text: 'Crush 8 lb of American 2-row, 1 lb of dark crystal and only 2 oz of roasted grain.', why: 'Two ounces of roast is enough to darken five gallons without making it taste like stout.' },
            { scene: 'mash', title: 'Mash', text: 'Bob leaves the mash up to you. An hour somewhere between 150 and 156°F suits most ales and lagers.', minutes: 60, temp: '150 to 156°F', level: 153, suggested: true },
            { scene: 'boil', title: 'A light hand with hops', text: 'Boil with ¼ oz each of Saaz and Cascade. Add ¼ oz each of Willamette and Hallertauer when the boil ends. That is one ounce of hops in the whole batch.' },
            { scene: 'ferment', title: 'Pitch plenty of lager yeast', text: 'Two 7 g packets go into a single five-gallon carboy.', why: 'Lager yeast works cold and slowly, so brewers pitch more of it than they would for an ale.', readings: [['Start', 1036], ['Finish', 1013]] },
            { scene: 'chill', title: 'Three weeks at 35°F', text: 'Move the carboy to a refrigerator at 35°F and leave it alone for three weeks.', temp: '35°F', days: '3 weeks' },
            { scene: 'pack', title: 'Bottle it', text: 'Prime and bottle after the cold rest.', why: 'Most of the yeast has settled out by now, so leave the last inch in the carboy and keep the bottles clear.' }
        ],
        quiz: [
            { q: 'What makes the beer dark?', options: ['Black patent malt', 'Dark crystal and 2 oz of roasted grain', 'A longer boil'], answer: 1, why: 'One pound of dark crystal does most of it, and the 2 oz of roast finishes the job.' },
            { q: 'What happens during the three weeks at 35°F?', options: ['The beer clears and smooths out', 'The hops add bitterness', 'The mash finishes'], answer: 0, why: 'That cold rest is what lagering means.' }
        ]
    },
    {
        id: 'clone-17',
        name: 'Celebration Clone No. 17',
        group: 'celebration',
        style: 'IPA, brew no. 161',
        award: 'Gold, World Cup of Beer, IPA',
        brewed: 'January 5, 2002',
        beer: '#a8480f',
        stats: [['Batch', '10 gal'], ['Starting gravity', '1.062'], ['Final gravity', '1.018 and 1.015'], ['Alcohol', 'about 5.8% and 6.2%']],
        malt: [
            ['Joseph Best 2-row', 27, '27 lb', '#e3bb6a'],
            ['Biscuit (DWC)', 4, '4 lb', '#c98f45'],
            ['Crystal 30L', 2, '2 lb', '#c9692a'],
            ['Crystal 70L', 2, '2 lb', '#a3431a'],
            ['Crystal 110L', 1, '1 lb', '#6f2810'],
            ['Wheat malt', 1, '1 lb', '#f0d9a0']
        ],
        hops: [
            ['Chinook, 12.5% alpha', '2 oz', '60 min', 60],
            ['Chinook', '2 oz', '45 min', 45],
            ['Chinook', '1 oz', '30 min', 30],
            ['Columbus, 15.7% alpha', '2 oz', '15 min', 15],
            ['Centennial, 10.9% alpha', '2 oz', '5 min', 5],
            ['Cascade', '2 oz', 'Steep after the boil', 'steep'],
            ['Northern Brewer', '1 oz', 'Steep after the boil', 'steep'],
            ['Centennial', '1 oz', 'Steep after the boil', 'steep'],
            ['Northern Brewer', '1 oz', 'Dry hop', 'dry'],
            ['Centennial, Cascade and Chinook', 'To taste', 'Dry hop', 'dry']
        ],
        yeast: [['1028, London Ale', 'Carboy A'], ['1084, Irish Ale', 'Carboy B']],
        extras: [['Irish moss, in the boil', '']],
        method: 'Heat the mash water to 178 to 180°F. Mash at 158 to 160°F for 15 minutes, then at 154 to 156°F for 45 minutes. Sparge with 200°F water. Boil for 60 minutes with Chinook at 60, 45 and 30 minutes, Columbus at 15 and Centennial at 5, plus Irish moss. Turn off the heat and steep the Cascade, Northern Brewer and Centennial. Starting gravity is 1.062. Split between two carboys and pitch at 80°F, 1028 in A and 1084 in B. Dry hop on January 28 and bottle on February 9, five weeks after brew day. A finished at 1.018 and B at 1.015.',
        pdf: 'celebration-ale-brew-log-1.pdf', pdfPage: 3, scans: ['log1-3'],
        carboys: ['A', 'B'],
        steps: [
            { scene: 'grain', title: 'Weigh out 37 lb of grain', text: 'Crush 27 lb of 2-row, 4 lb of biscuit, three shades of crystal and a pound of wheat.' },
            { scene: 'mash', title: 'Mash in two rests', text: 'Start with water at 178 to 180°F. Hold the mash at 158 to 160°F for 15 minutes, then 154 to 156°F for 45 more. Sparge with 200°F water.', minutes: 60, temp: '154 to 160°F', level: 157 },
            { scene: 'boil', title: 'Five hop additions in an hour', text: 'Move the slider through the boil to see each addition go in. When the heat is off, steep 4 oz more.' },
            { scene: 'ferment', title: 'Split it between two yeasts', text: 'Pitch at 80°F. Carboy A gets 1028, London Ale. Carboy B gets 1084, Irish Ale, and it finished a little drier.', temp: 'Pitch at 80°F', readings: [['Start', 1062], ['Carboy A', 1018], ['Carboy B', 1015]] },
            { scene: 'dry', title: 'Dry hop with four varieties', text: 'On January 28, a bit over three weeks in, add Centennial, Cascade, Chinook and 1 oz of Northern Brewer.', days: '12 days' },
            { scene: 'pack', title: 'Bottle', text: 'Prime and bottle. This batch was bottled on February 9, five weeks after brew day.', why: 'Hop aroma fades quickly, so drink this one fresh.' }
        ],
        quiz: [
            { q: 'Which hop goes in with 15 minutes left?', options: ['Chinook', 'Columbus', 'Cascade'], answer: 1, why: 'Chinook covers the first half of the boil, then Columbus goes in at 15 minutes.' },
            { q: 'Why did carboys A and B finish at different gravities?', options: ['Different yeast', 'Different grain', 'Different boil'], answer: 0, why: 'Same wort, two strains. 1084 fermented a little further than 1028.' }
        ]
    },
    {
        id: 'clone-28',
        name: 'Celebration Clone No. 28',
        group: 'celebration',
        style: 'American amber, brew no. 218',
        award: 'Gold, BABO 2007, American Amber Ale',
        brewed: 'March 16, 2007',
        beer: '#a8480f',
        stats: [['Batch', '10 gal'], ['Starting gravity', '1.065'], ['Final gravity', '1.014'], ['Alcohol', 'about 6.7%'], ['Bitterness', '82 IBU']],
        malt: [
            ['GW 2-row', 28, '28 lb', '#e3bb6a'],
            ['Victory', 3, '3 lb', '#c98f45'],
            ['Crystal 13L', 2, '2 lb', '#d98a3a'],
            ['Flaked barley', 2, '2 lb', '#f3e2b4'],
            ['Crystal 70L', 1, '1 lb', '#a3431a'],
            ['Crystal 110L', 1, '1 lb', '#6f2810'],
            ['Wheat malt', 1, '1 lb', '#f0d9a0']
        ],
        hops: [
            ['Chinook, 12.1% alpha', '2 oz', '60 min', 60],
            ['Chinook', '1½ oz', '40 min', 40],
            ['Cascade, 7.7% alpha', '2 oz', '10 min', 10],
            ['Centennial pellets', '1 oz', '1 min', 1],
            ['Centennial', '3 oz', 'Steep 30 min', 'steep'],
            ['Cascade', '1 oz', 'Steep 30 min', 'steep'],
            ['Centennial pellets', '1 oz', 'Dry hop', 'dry'],
            ['Cascade pellets', '1 oz', 'Dry hop', 'dry']
        ],
        yeast: [['1028, London Ale', ''], ['1056, American Ale', '']],
        extras: [['Irish moss', '25 min left in the boil']],
        method: 'Heat the strike water to 178 to 180°F and mash at 156 to 160°F, aiming for 158°F, for 60 minutes. Sparge at 176°F for 45 minutes. Boil for 60 minutes with Chinook at 60 and 40 minutes, Irish moss at 25, Cascade at 10 and Centennial at 1. Turn off the heat and steep 3 oz of Centennial and 1 oz of Cascade for 30 minutes. Starting gravity is 1.065. Pitch at about 82°F and ferment at 70°F. Dry hop on April 1 with 1 oz each of Centennial and Cascade pellets, and bottle on April 21. It finished at 1.014.',
        pdf: 'celebration-ale-brew-log-1.pdf', pdfPage: 4, scans: ['log1-4'],
        carboys: ['A', 'B'],
        steps: [
            { scene: 'grain', title: 'Weigh out 38 lb of grain', text: 'Crush 28 lb of 2-row, 3 lb of Victory, three shades of crystal, 2 lb of flaked barley and a pound of wheat.' },
            { scene: 'mash', title: 'Mash at 158°F', text: 'Start with water at 178 to 180°F, then hold 156 to 160°F for an hour. Sparge at 176°F for 45 minutes.', minutes: 60, temp: '158°F', level: 158 },
            { scene: 'boil', title: 'Bitter first, aroma last', text: 'Chinook goes in early, Cascade and Centennial go in late. When the heat is off, steep 4 oz more for 30 minutes.' },
            { scene: 'ferment', title: 'Ferment at 70°F', text: 'Pitch at about 82°F and let it settle to 70°F. This batch used two strains, 1028 London Ale and 1056 American Ale.', temp: '70°F', readings: [['Start', 1065], ['Finish', 1014]] },
            { scene: 'dry', title: 'Dry hop', text: 'On April 1, about two weeks in, add 1 oz each of Centennial and Cascade pellets.', days: '20 days' },
            { scene: 'pack', title: 'Bottle', text: 'Prime and bottle. This batch was bottled on April 21, five weeks after brew day.', why: 'Hop aroma fades quickly, so drink this one fresh.' }
        ],
        quiz: [
            { q: 'Which addition gives the most aroma?', options: ['Chinook at 60 minutes', 'Chinook at 40 minutes', 'The 30-minute steep after the boil'], answer: 2, why: 'A long boil drives aroma off. Steeping with the heat off keeps it in the beer.' },
            { q: 'What is the target mash temperature?', options: ['148°F', '158°F', '178°F'], answer: 1, why: 'The 178 to 180°F figure is the water before it meets the cooler grain.' }
        ]
    },
    {
        id: 'clone-32',
        name: 'Celebration Clone No. 32',
        group: 'celebration',
        style: 'American amber, brew no. 229',
        award: 'Third, World Cup of Beer 2009, American Amber Ale',
        brewed: 'November 1, 2008',
        beer: '#a8480f',
        stats: [['Batch', '10 gal'], ['Starting gravity', '1.064'], ['Final gravity', '1.014'], ['Alcohol', 'about 6.6%'], ['Bitterness', '92 IBU']],
        malt: [
            ['Maris Otter', 27, '27 lb', '#e3bb6a'],
            ['Victory', 2.5, '2½ lb', '#c98f45'],
            ['Crystal 13L', 2, '2 lb', '#d98a3a'],
            ['Crystal 70L', 2, '2 lb', '#a3431a'],
            ['Flaked barley', 1, '1 lb', '#f3e2b4'],
            ['Wheat malt', 1, '1 lb', '#f0d9a0'],
            ['Carapils', 1, '1 lb', '#ecc987'],
            ['Biscuit', 0.5, '½ lb', '#b87a35']
        ],
        hops: [
            ['Chinook whole, 12.1% alpha', '2 oz', '60 min', 60],
            ['Chinook whole', '1½ oz', '45 min', 45],
            ['Chinook whole', '1½ oz', '15 min', 15],
            ['Cascade pellets, 5.1% alpha', '2 oz', '10 min', 10],
            ['Centennial pellets', '3 oz', 'Steep after the boil', 'steep'],
            ['Cascade pellets', '2 oz', 'Steep after the boil', 'steep'],
            ['Centennial pellets', '½ oz, twice', 'Dry hop, day 7 and day 14', 'dry'],
            ['Cascade pellets', '1 oz', 'Dry hop, day 14', 'dry'],
            ['Chinook whole', '1½ oz', 'Dry hop, day 14', 'dry']
        ],
        yeast: [['1028, London Ale', '3 packs']],
        extras: [['Irish moss', '20 min left in the boil']],
        boilMinutes: 75,
        method: 'Mash at 154 to 156°F for an hour. Stir in the flaked barley, wheat and Carapils 15 minutes into the mash. Sparge for 50 minutes with 193°F water, which drops to 178°F in the cooler. Gravity before the boil is 1.058. Boil for 75 minutes: Chinook at 60, 45 and 15 minutes, Irish moss at 20, and Cascade at 10. Turn off the heat and steep 3 oz of Centennial and 2 oz of Cascade. Combine three packs of yeast with 200 ml of wort in a sterile jar, pitch at 72°F and ferment at 64 to 68°F. Dry hop on days 7 and 14. On day 21, keg carboy A and bottle carboy B.',
        pdf: 'celebration-ale-brew-log-2.pdf', pdfPage: 1, scans: ['log2-1', 'log2-2'],
        carboys: ['A', 'B'],
        steps: [
            { scene: 'grain', title: 'Weigh out 37 lb of grain', text: 'Crush 27 lb of Maris Otter, then seven smaller additions. Keep the flaked barley, wheat and Carapils to one side.' },
            { scene: 'mash', title: 'Mash from noon to one', text: 'Hold 154 to 156°F for an hour. Stir in the three grains you set aside 15 minutes in. Sparge for 50 minutes with 193°F water.', minutes: 60, temp: '154 to 156°F', level: 155 },
            { scene: 'boil', title: 'Boil for 75 minutes', text: 'The first 15 minutes have no hops at all. Then Chinook goes in three times and Cascade once. Steep 5 oz more when the heat is off.' },
            { scene: 'ferment', title: 'Watch the gravity fall', text: 'Mix three packs of 1028 with 200 ml of wort in a sterile jar and pitch at 72°F. It was fermenting within 12 hours.', temp: '64 to 68°F', readings: [['Day 0', 1064], ['Day 7', 1032], ['Day 14', 1020], ['Finish', 1014]] },
            { scene: 'dry', title: 'Dry hop twice', text: 'On day 7, add ½ oz of Centennial. On day 14, add another ½ oz of Centennial, 1 oz of Cascade and 1½ oz of whole Chinook. Then carboy A goes in the refrigerator and B in a closet.', days: '14 days' },
            { scene: 'pack', title: 'Keg one, bottle one', text: 'On day 21, carboy A went into a keg. Carboy B filled ten 750 ml bottles, two 1.6-pint bottles and 23 twelve-ounce bottles.', keg: true, why: 'A keg is ready to pour sooner. Bottles are what you need to enter a competition, or to bring to a meeting.' }
        ],
        quiz: [
            { q: 'What happens in the first 15 minutes of this boil?', options: ['Chinook goes in', 'Nothing is added', 'Irish moss goes in'], answer: 1, why: 'It is a 75-minute boil, and the first hops go in with 60 minutes left.' },
            { q: 'Gravity was 1.032 on day 7. Was the beer finished?', options: ['Yes', 'No, it dropped to 1.014', 'It never fermented'], answer: 1, why: 'It still had two weeks to go. Take readings and wait until they stop falling before you package.' }
        ]
    },
    {
        id: 'clone-36',
        name: 'Celebration Clone No. 36',
        group: 'celebration',
        style: 'American amber, brew no. 239',
        award: 'Silver, BABO 2010, American Amber Ale',
        brewed: 'March 6, 2010',
        beer: '#a8480f',
        stats: [['Batch', '10 gal'], ['Starting gravity', '1.072'], ['Final gravity', '1.018'], ['Alcohol', 'about 7.1%'], ['Bitterness', '72 IBU']],
        malt: [
            ['Maris Otter', 25, '25 lb', '#e3bb6a'],
            ['Biscuit', 2, '2 lb', '#c98f45'],
            ['Carastan 13/20', 1, '1 lb', '#d98a3a'],
            ['Carastan 70/80', 1, '1 lb', '#a3431a'],
            ['Wheat malt', 1, '1 lb', '#f0d9a0'],
            ['Carapils', 1, '1 lb', '#ecc987']
        ],
        hops: [
            ['Chinook, 12.4% alpha', '1 oz', '60 min', 60],
            ['Chinook', '1 oz', '45 min', 45],
            ['Chinook', '2 oz', '30 min', 30],
            ['Cascade pellets, 5.4% alpha', '2 oz', '10 min', 10],
            ['Centennial, 11.5% alpha', '2 oz', '1 min', 1],
            ['Cascade', '2 oz', 'Steep after the boil', 'steep'],
            ['Centennial', '2 oz', 'Steep after the boil', 'steep'],
            ['Cascade', '1 oz', 'Dry hop', 'dry']
        ],
        yeast: [['1028, London Ale', '']],
        extras: [['Irish moss', '']],
        method: 'Heat the strike water to 176°F and mash at 150 to 154°F for 75 minutes. Sparge for about 45 minutes with 195°F water, which drops to 180°F. Boil for 60 minutes with Chinook at 60, 45 and 30 minutes, Cascade at 10 and Centennial at 1, plus Irish moss. Turn off the heat and steep 2 oz each of Cascade and Centennial. Starting gravity is 1.072. Pitch 1028 at 78°F. Dry hop on March 14 with 1 oz of Cascade, and bottle on April 3. It finished at 1.018.',
        pdf: 'celebration-ale-brew-log-2.pdf', pdfPage: 3, scans: ['log2-3'],
        carboys: ['A', 'B'],
        steps: [
            { scene: 'grain', title: 'Weigh out 31 lb of grain', text: 'Crush 25 lb of Maris Otter, 2 lb of biscuit, and a pound each of light Carastan, dark Carastan, wheat and Carapils.' },
            { scene: 'mash', title: 'A longer, cooler mash', text: 'Start with water at 176°F and hold 150 to 154°F for 75 minutes. Sparge with 195°F water for about 45 minutes.', minutes: 75, temp: '150 to 154°F', level: 152 },
            { scene: 'boil', title: 'Five additions, then a steep', text: 'Four ounces of Chinook go in over the first half hour. Cascade and Centennial finish it, with 4 oz more steeped after the heat is off.' },
            { scene: 'ferment', title: 'One yeast for the batch', text: 'Pitch 1028, London Ale, at 78°F.', temp: 'Pitch at 78°F', readings: [['Start', 1072], ['Finish', 1018]] },
            { scene: 'dry', title: 'Dry hop at day 8', text: 'Add 1 oz of Cascade on March 14.', days: '20 days' },
            { scene: 'pack', title: 'Bottle', text: 'Prime and bottle. This batch was bottled on April 3, four weeks after brew day.', why: 'Hop aroma fades quickly, so drink this one fresh.' }
        ],
        quiz: [
            { q: 'How does this mash compare with No. 28?', options: ['Cooler and longer', 'Hotter and shorter', 'The same'], answer: 0, why: 'No. 36 holds 150 to 154°F for 75 minutes. No. 28 holds 158°F for 60.' },
            { q: 'How much Chinook goes into the boil?', options: ['1 oz', '2 oz', '4 oz'], answer: 2, why: '1 oz at 60 minutes, 1 oz at 45 and 2 oz at 30.' }
        ]
    },
    {
        id: 'clone-v2',
        name: 'Celebration Clone V2',
        group: 'celebration',
        style: 'American pale ale, 5 gallons',
        award: '',
        brewed: '',
        beer: '#b9570f',
        stats: [['Batch', '5 gal'], ['Starting gravity', '1.066'], ['Final gravity', '1.016'], ['Alcohol', '6.7%'], ['Bitterness', '64 IBU']],
        malt: [
            ['US 2-row', 11.375, '11 lb 6 oz', '#e3bb6a'],
            ['US Caramel 40L', 1.5, '1 lb 8 oz', '#b4551a']
        ],
        hops: [
            ['Chinook pellets, 11% alpha', '¾ oz', '60 min', 60],
            ['Centennial whole, 9.4% alpha', '¾ oz', '60 min', 60],
            ['Cascade whole, 7.7% alpha', '1 oz', '15 min', 15],
            ['Centennial whole, 8.5% alpha', '1 oz', '15 min', 15],
            ['Cascade whole, 4.5% alpha', '1 oz', 'Dry hop', 'dry']
        ],
        yeast: [['Wyeast 1056, American Ale', '']],
        extras: [['Whirlfloc tablet, in the boil', '0.05 oz']],
        boilMinutes: 90,
        method: 'This is the one to start with: five gallons, two malts and three hops. Mash 11 lb 6 oz of 2-row with 1 lb 8 oz of Caramel 40L. Hold 156°F for 60 minutes, raise it to 168°F to finish, and sparge at 170°F. Collect 7 gallons at 1.057 and boil for 90 minutes. Add Chinook and Centennial with 60 minutes left, then Cascade and Centennial with 15 left, plus the Whirlfloc. Expect a starting gravity of 1.066. Ferment with Wyeast 1056 at 66°F to about 1.016, and dry hop with 1 oz of Cascade. For 10 gallons, double everything.',
        pdf: 'celebration-ale-brew-log-2.pdf', pdfPage: 4, scans: ['log2-4', 'log2-5'],
        carboys: ['1'],
        steps: [
            { scene: 'grain', title: 'Weigh out two malts', text: 'Crush 11 lb 6 oz of 2-row and 1 lb 8 oz of Caramel 40L.' },
            { scene: 'mash', title: 'Mash at 156°F', text: 'Hold 156°F for an hour, raise it to 168°F to finish, then sparge at 170°F. Collect 7 gallons.', minutes: 60, temp: '156°F', level: 156 },
            { scene: 'boil', title: 'Boil for 90 minutes', text: 'Wait 30 minutes before the first hops. There are only two moments to remember: 60 minutes left and 15 minutes left.' },
            { scene: 'ferment', title: 'Ferment at 66°F', text: 'Pitch Wyeast 1056 and hold 66°F. The recipe predicts it will finish around 1.016.', temp: '66°F', readings: [['Start', 1066], ['Finish', 1016]] },
            { scene: 'dry', title: 'Dry hop with Cascade', text: 'Add 1 oz of whole Cascade once fermentation is finished.' },
            { scene: 'pack', title: 'Package it', text: 'Bottle it or keg it, then bring some to a meeting.', why: 'We open every meeting with 30 minutes of sharing homebrew, and there are BJCP judges to give you feedback.' }
        ],
        quiz: [
            { q: 'The boil is 90 minutes. When do the first hops go in?', options: ['Right away', 'After 30 minutes', 'After 75 minutes'], answer: 1, why: 'Hop times count down to the end of the boil, so 60 minutes left means 30 minutes in.' },
            { q: 'Why is this a good first all-grain recipe?', options: ['It has no hops', 'Five gallons, two malts, few additions', 'It needs no yeast'], answer: 1, why: 'There is less to weigh and less to time, so you can pay attention to the process.' }
        ]
    }
];

const RECIPE_GROUPS = {
    hufford: {
        title: "Bob Hufford's winners",
        blurb: 'Four award-winning beers, brewed 1984 to 1987.'
    },
    celebration: {
        title: 'Celebration Ale clones',
        blurb: 'The best of 53 tries at one beer, from 1993 to 2021.'
    }
};

// Why each stage matters. Shown in the walkthrough unless a step has its own.
const SCENE_WHY = {
    grain: 'The pale base malt supplies most of the sugar. The rest is there for color, body and flavor, so small amounts matter.',
    mash: 'Hot water wakes up enzymes in the malt that turn starch into sugar. A cooler mash makes a drier beer, a warmer one leaves more body.',
    boil: 'Time in the boil decides what a hop does. An hour pulls out bitterness. The last few minutes keep flavor and aroma.',
    ferment: 'Yeast eats sugar and makes alcohol and CO2. Sugar makes wort dense, so gravity falls as the beer gets stronger.',
    dry: 'Dry hops go in after the boil is long over, so they add aroma with very little bitterness.',
    chill: 'Weeks near freezing let yeast and haze settle and smooth out rough flavors. That cold rest is what lagering means.',
    pack: 'A little sugar wakes the yeast up again. The CO2 it makes is trapped in the bottle, and that is your carbonation.'
};
