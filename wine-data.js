/* Petit Cafe wine list — single source for Greek and English.
   Unavailable prices are null. needsReview is internal only. */
window.WINE_LIST = {
  categories: [
    { id: "white", el: "Λευκά κρασιά", en: "White Wines" },
    { id: "rose", el: "Ροζέ κρασιά", en: "Rosé Wines" },
    { id: "red", el: "Κόκκινα κρασιά", en: "Red Wines" },
    { id: "sparkling", el: "Αφρώδεις οίνοι", en: "Sparkling Wines" },
    { id: "champagne", el: "Σαμπάνιες", en: "Champagne" },
    { id: "platters", el: "Ποικιλία τυριών / αλλαντικών", en: "Cheese & Charcuterie Platters" }
  ],
  subcategories: [
    { id: "greek-varieties", category: "white", el: "Ελληνικές ποικιλίες", en: "Greek Varieties" },
    { id: "white-blends", category: "white", el: "Λευκές ποικιλίες σε συνδυασμό", en: "White Blends" },
    { id: "intl-white-greece", category: "white", el: "Διεθνείς λευκές ποικιλίες από Ελλάδα", en: "International White Varieties from Greece" },
    { id: "imported-white", category: "white", el: "Λευκά εισαγωγής", en: "Imported White Wines" },
    { id: "greek-rose", category: "rose", el: "Ελληνικά ροζέ", en: "Greek Rosé Wines" },
    { id: "imported-rose", category: "rose", el: "Ροζέ εισαγωγής", en: "Imported Rosé Wines" },
    { id: "native-greek", category: "red", el: "Γηγενείς ποικιλίες", en: "Native Greek Varieties" },
    { id: "intl-red-greece", category: "red", el: "Διεθνείς ποικιλίες από Ελλάδα", en: "International Red Varieties from Greece" },
    { id: "imported-red", category: "red", el: "Ερυθρά εισαγωγής", en: "Imported Red Wines" },
    { id: "sweet-wine", category: "sparkling", el: "Γλυκό κρασί", en: "Sweet Wine" }
  ],
  wines: [
    { id: "gerovassiliou-malagousia", category: "white", subcategory: "greek-varieties", winery: { el: "Κτήμα Γεροβασιλείου", en: "Gerovassiliou Estate" }, name: { el: "«Μαλαγουζιά»", en: "«Malagousia»" }, region: { el: "Π.Γ.Ε. Επανωμή", en: "PGI Epanomi" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Μαλαγουζιά", en: "Malagousia" }, bottle: 40, glass: null, takeaway: 20 },
    { id: "tsilili-malagousia", category: "white", subcategory: "greek-varieties", winery: { el: "Τσιλιλή", en: "Tsilili" }, name: { el: "100% Μαλαγουζιά", en: "100% Malagousia" }, region: { el: "Θεσσαλία", en: "Thessaly" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Μαλαγουζιά", en: "Malagousia" }, bottle: 35, glass: 8, takeaway: 17.5, needsReview: true },
    { id: "mitravelas-lefko-se-gri", category: "white", subcategory: "greek-varieties", winery: { el: "Κτήμα Μητραβέλα", en: "Mitravelas Estate" }, name: { el: "«Λευκό σε γκρι»", en: "«Lefko se Gri»" }, region: { el: "Π.Γ.Ε. Πελοπόννησος", en: "PGI Peloponnese" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Μοσχοφίλερο", en: "Moschofilero" }, bottle: 28, glass: 7, takeaway: 12.8 },
    { id: "lavaro-garlemis", category: "white", subcategory: "greek-varieties", winery: { el: "Οικογένεια Γαρλέμη", en: "Garlemis Family" }, name: "Lavaro", region: { el: "Δομοκός", en: "Domokos" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Ασύρτικο", en: "Assyrtiko" }, bottle: 35, glass: 8, takeaway: 19.5 },
    { id: "lyrarakis-vidiano", category: "white", subcategory: "greek-varieties", winery: { el: "Κτήμα Λυραράκη", en: "Lyrarakis Estate" }, name: { el: "«Βιδιανό»", en: "«Vidiano»" }, region: { el: "Π.Γ.Ε. Κρήτη", en: "PGI Crete" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Βιδιανό", en: "Vidiano" }, bottle: 30, glass: 7, takeaway: 12.5 },
    { id: "mikra-thira-nychteri", category: "white", subcategory: "greek-varieties", winery: { el: "Μικρά Θήρα", en: "Mikra Thira" }, name: { el: "«Νυχτέρι»", en: "«Nykteri»" }, region: { el: "Π.Ο.Π. Σαντορίνη", en: "PDO Santorini" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Ασύρτικο, Αθήρι", en: "Assyrtiko, Athiri" }, bottle: 70, glass: null, takeaway: 42 },
    { id: "lyrarakis-psarades", category: "white", subcategory: "greek-varieties", winery: { el: "Κτήμα Λυραράκη", en: "Lyrarakis Estate" }, name: { el: "«Ψαράδες»", en: "«Psarades»" }, region: { el: "Π.Γ.Ε. Κρήτη", en: "PGI Crete" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Δαφνί", en: "Dafni" }, bottle: 35, glass: 7, takeaway: 20 },

    { id: "biblia-chora-white", category: "white", subcategory: "white-blends", winery: { el: "Κτήμα Βίβλια Χώρα", en: "Biblia Chora Estate" }, name: { el: "Κτήμα Βίβλια Χώρα", en: "Biblia Chora Estate" }, region: { el: "Π.Γ.Ε. Παγγαίο", en: "PGI Pangeon" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Sauvignon Blanc, Ασύρτικο", en: "Sauvignon Blanc, Assyrtiko" }, bottle: 32, glass: 7, takeaway: 20 },
    { id: "oenops-apla-white", category: "white", subcategory: "white-blends", winery: "Oenops", name: { el: "«Απλά»", en: "«Apla»" }, region: { el: "Δράμα", en: "Drama" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Μαλαγουζιά, Βιδιανό, Ασύρτικο", en: "Malagousia, Vidiano, Assyrtiko" }, bottle: 30, glass: 6, takeaway: 14.5 },
    { id: "theopetra-estate", category: "white", subcategory: "white-blends", winery: { el: "Θεόπετρα Estate", en: "Theopetra Estate" }, name: { el: "Θεόπετρα Estate", en: "Theopetra Estate" }, region: { el: "Θεσσαλία", en: "Thessaly" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Ασύρτικο, Μαλαγουζιά", en: "Assyrtiko, Malagousia" }, bottle: 30, glass: 6, takeaway: 14.5 },
    { id: "biblia-chora-ovilos", category: "white", subcategory: "white-blends", winery: { el: "Κτήμα Βίβλια Χώρα", en: "Biblia Chora Estate" }, name: { el: "«Όβηλος»", en: "«Ovilos»" }, region: { el: "Π.Γ.Ε. Παγγαίο", en: "PGI Pangeon" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Ασύρτικο, Semillon", en: "Assyrtiko, Semillon" }, bottle: 50, glass: null, takeaway: 33 },

    { id: "gerovassiliou-chardonnay", category: "white", subcategory: "intl-white-greece", winery: { el: "Κτήμα Γεροβασιλείου", en: "Gerovassiliou Estate" }, name: "«Chardonnay»", grapes: { el: "Chardonnay", en: "Chardonnay" }, bottle: 48, glass: null, takeaway: 23.5 },

    { id: "dastruc-chardonnay", category: "white", subcategory: "imported-white", winery: "d'Astruc", name: "Chardonnay", country: { el: "Γαλλία", en: "France" }, grapes: { el: "Chardonnay", en: "Chardonnay" }, bottle: 35, glass: 7, takeaway: 18 },
    { id: "drouhin-chablis", category: "white", subcategory: "imported-white", winery: "Joseph Drouhin", name: "«Chablis AC»", region: { el: "Bourgogne", en: "Burgundy" }, country: { el: "Γαλλία", en: "France" }, grapes: { el: "Chardonnay", en: "Chardonnay" }, bottle: 70, glass: null, takeaway: 38 },
    { id: "dr-giebel", category: "white", subcategory: "imported-white", winery: "Dr. Giebel", name: "Dr. Giebel", country: { el: "Γερμανία", en: "Germany" }, grapes: { el: "Sauvignon Blanc", en: "Sauvignon Blanc" }, bottle: 35, glass: 7, takeaway: null, needsReview: true },
    { id: "delas-viognier", category: "white", subcategory: "imported-white", winery: "Delas Frères", name: "«Viognier»", region: { el: "Rhône", en: "Rhône" }, country: { el: "Γαλλία", en: "France" }, grapes: { el: "Viognier", en: "Viognier" }, bottle: 35, glass: null, takeaway: 16 },
    { id: "campagnola-pinot-grigio", category: "white", subcategory: "imported-white", winery: "Campagnola", name: "Pinot Grigio", country: { el: "Ιταλία", en: "Italy" }, grapes: { el: "Pinot Grigio", en: "Pinot Grigio" }, bottle: 26, glass: 6, takeaway: 14, needsReview: true },

    { id: "amuse-rose", category: "rose", subcategory: "greek-rose", winery: "Amuse", name: "Amuse", grapes: { el: "Sauvignon Blanc, Μούχταρο", en: "Sauvignon Blanc, Mouchtaro" }, bottle: 35, glass: 8, takeaway: 18.5 },
    { id: "gerovassiliou-xinomavro-rose", category: "rose", subcategory: "greek-rose", winery: { el: "Κτήμα Γεροβασιλείου", en: "Gerovassiliou Estate" }, name: { el: "«Ξινόμαυρο»", en: "«Xinomavro»" }, region: { el: "Π.Γ.Ε. Επανωμή", en: "PGI Epanomi" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Ξινόμαυρο", en: "Xinomavro" }, bottle: 36, glass: 8, takeaway: 19.5 },
    { id: "oenops-apla-rose", category: "rose", subcategory: "greek-rose", winery: "Oenops", name: { el: "«Απλά»", en: "«Apla»" }, region: { el: "Δράμα", en: "Drama" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Ξινόμαυρο, Λημνιώνα, Μαυρούδι", en: "Xinomavro, Limniona, Mavroudi" }, bottle: 30, glass: 7, takeaway: 16 },
    { id: "la-tour-melas-idylle", category: "rose", subcategory: "greek-rose", winery: "La Tour Melas", name: "«Idylle d'Achinos»", region: { el: "Φθιώτιδα", en: "Phthiotis" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Grenache, Syrah, Αγιωργίτικο", en: "Grenache, Syrah, Agiorgitiko" }, bottle: 43, glass: null, takeaway: 19.5 },
    { id: "biblia-chora-vivlinos", category: "rose", subcategory: "greek-rose", winery: { el: "Κτήμα Βίβλια Χώρα", en: "Biblia Chora Estate" }, name: { el: "«Βίβλινος»", en: "«Vivlinos»" }, region: { el: "Π.Γ.Ε. Καβάλα", en: "PGI Kavala" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Syrah", en: "Syrah" }, bottle: 40, glass: 8, takeaway: 20 },

    { id: "ott-romassan-bandol", category: "rose", subcategory: "imported-rose", winery: "Domaines Ott Château Romassan", name: "«Bandol Rosé AC»", region: { el: "Provence", en: "Provence" }, country: { el: "Γαλλία", en: "France" }, grapes: { el: "Cinsault, Grenache, Mourvèdre, Syrah", en: "Cinsault, Grenache, Mourvèdre, Syrah" }, bottle: 90, glass: null, takeaway: 49 },
    { id: "chateau-de-berne", category: "rose", subcategory: "imported-rose", winery: "Château de Berne", name: "Château de Berne", region: { el: "Provence", en: "Provence" }, country: { el: "Γαλλία", en: "France" }, bottle: 35, glass: 7, takeaway: 18, needsReview: true },
    { id: "esclans-whispering-angel", category: "rose", subcategory: "imported-rose", winery: "Château d'Esclans", name: "«Whispering Angel»", region: { el: "Provence", en: "Provence" }, country: { el: "Γαλλία", en: "France" }, grapes: { el: "Cinsault, Grenache, Carignan, Vermentino, Syrah", en: "Cinsault, Grenache, Carignan, Vermentino, Syrah" }, bottle: 40, glass: 9, takeaway: 18 },

    { id: "titou-goumenissa", category: "red", subcategory: "native-greek", winery: { el: "Μικρό Κτήμα Τίτου", en: "Mikro Ktima Titou" }, name: { el: "«Γουμένισσα»", en: "«Goumenissa»" }, grapes: { el: "Νεγκόσκα, Ξινόμαυρο", en: "Negoska, Xinomavro" }, bottle: 35, glass: 8, takeaway: 17 },
    { id: "tsouris-porte-divino", category: "red", subcategory: "native-greek", winery: { el: "Κτήμα Τσουρή", en: "Tsouris Estate" }, name: "«Porte Divino»", grapes: { el: "Αγιωργίτικο, Merlot", en: "Agiorgitiko, Merlot" }, bottle: 30, glass: 6, takeaway: 14, needsReview: true },
    { id: "biblia-chora-areti", category: "red", subcategory: "native-greek", winery: { el: "Κτήμα Βίβλια Χώρα", en: "Biblia Chora Estate" }, name: { el: "«Αρετή»", en: "«Areti»" }, region: { el: "Π.Γ.Ε. Παγγαίο", en: "PGI Pangeon" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Αγιωργίτικο", en: "Agiorgitiko" }, bottle: 50, glass: null, takeaway: 22 },
    { id: "gerovassiliou-avaton", category: "red", subcategory: "native-greek", winery: { el: "Κτήμα Γεροβασιλείου", en: "Gerovassiliou Estate" }, name: "«Avaton»", region: { el: "Π.Γ.Ε. Επανωμή", en: "PGI Epanomi" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Λημνιό, Μαυρούδι, Μαυροτράγανο", en: "Limnio, Mavroudi, Mavrotragano" }, bottle: 55, glass: null, takeaway: 27 },
    { id: "garlemis-mavroudi", category: "red", subcategory: "native-greek", winery: { el: "Γαρλέμη", en: "Garlemis" }, name: { el: "«Μαυρούδι Wild Ferment»", en: "«Mavroudi Wild Ferment»" }, region: { el: "Θεσσαλία", en: "Thessaly" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Μαυρούδι", en: "Mavroudi" }, bottle: 35, glass: 8, takeaway: 18 },
    { id: "thymiopoulos-gi-kai-ouranos", category: "red", subcategory: "native-greek", winery: { el: "Θυμιόπουλος", en: "Thymiopoulos" }, name: { el: "«Γη και Ουρανός»", en: "«Gi kai Ouranos»" }, region: { el: "Π.Ο.Π. Νάουσα", en: "PDO Naoussa" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Ξινόμαυρο", en: "Xinomavro" }, bottle: 40, glass: null, takeaway: 20 },
    { id: "oenops-apla-red", category: "red", subcategory: "native-greek", winery: "Oenops", name: { el: "«Απλά»", en: "«Apla»" }, grapes: { el: "Ξινόμαυρο, Λημνιώνα, Μαυρούδι", en: "Xinomavro, Limniona, Mavroudi" }, bottle: 40, glass: 8, takeaway: 19 },

    { id: "nerantzis-syrah", category: "red", subcategory: "intl-red-greece", winery: { el: "Κτήμα Νεραντζή", en: "Nerantzi Estate" }, name: "«Syrah»", region: { el: "Π.Γ.Ε. Σέρρες", en: "PGI Serres" }, country: { el: "Ελλάδα", en: "Greece" }, grapes: { el: "Syrah", en: "Syrah" }, bottle: 65, glass: null, takeaway: 31 },

    { id: "lapostolle-carmenere", category: "red", subcategory: "imported-red", winery: "Casa Lapostolle", name: "«Carmenere Grand Selection»", country: { el: "Χιλή", en: "Chile" }, grapes: { el: "Carmenere", en: "Carmenere" }, bottle: 42, glass: null, takeaway: 19 },
    { id: "stomennano-chianti", category: "red", subcategory: "imported-red", winery: "Stomennano", name: "«Chianti Classico»", region: { el: "Τοσκάνη", en: "Tuscany" }, country: { el: "Ιταλία", en: "Italy" }, grapes: { el: "Canaiolo Nero, Sangiovese", en: "Canaiolo Nero, Sangiovese" }, bottle: 40, glass: null, takeaway: 24.5 },
    { id: "eric-louis-pinot-noir", category: "red", subcategory: "imported-red", winery: "Eric Louis", name: "Pinot Noir", country: { el: "Γαλλία", en: "France" }, grapes: { el: "Pinot Noir", en: "Pinot Noir" }, bottle: 40, glass: 8, takeaway: null },
    { id: "sottimano-nebbiolo", category: "red", subcategory: "imported-red", winery: "Sottimano", name: "«Nebbiolo Langhe»", region: { el: "Piemonte", en: "Piedmont" }, country: { el: "Ιταλία", en: "Italy" }, grapes: { el: "Nebbiolo", en: "Nebbiolo" }, bottle: 65, glass: null, takeaway: 39 },
    { id: "clos-de-siete", category: "red", subcategory: "imported-red", winery: "Clos de Siete by Michel Rolland", name: "Clos de Siete", country: { el: "Αργεντινή", en: "Argentina" }, grapes: { el: "Malbec, Cabernet Sauvignon", en: "Malbec, Cabernet Sauvignon" }, bottle: 50, glass: null, takeaway: 32 },
    { id: "cuvee-ioannis-syrah", category: "red", subcategory: "imported-red", winery: "Cuvée Ioannis", name: "Syrah", grapes: { el: "Syrah", en: "Syrah" }, bottle: 40, glass: 8, takeaway: null, needsReview: true },
    { id: "torres-altos-ibericos", category: "red", subcategory: "imported-red", winery: "Familia Torres", name: "«Altos Ibéricos Crianza»", region: { el: "Rioja", en: "Rioja" }, country: { el: "Ισπανία", en: "Spain" }, grapes: { el: "Tempranillo", en: "Tempranillo" }, bottle: 35, glass: 7, takeaway: 16 },

    { id: "zardetto-prosecco", category: "sparkling", subcategory: "sparkling-list", winery: "Zardetto", name: "«Prosecco Brut»", region: { el: "Piemonte", en: "Piedmont" }, country: { el: "Ιταλία", en: "Italy" }, grapes: { el: "Chardonnay, Glera", en: "Chardonnay, Glera" }, bottle: 30, glass: 6, takeaway: 14.5 },
    { id: "anselmi-zelina", category: "sparkling", subcategory: "sparkling-list", winery: "Anselmi Zelina", name: "«Moscato Rosa»", region: { el: "Friuli", en: "Friuli" }, country: { el: "Ιταλία", en: "Italy" }, grapes: { el: "Moscato", en: "Moscato" }, bottle: 30, glass: 6, takeaway: 14.5 },
    { id: "truffle-hunter-leda", category: "sparkling", subcategory: "sparkling-list", winery: "Truffle Hunter Leda", name: "«Moscato d'Asti»", region: { el: "Piemonte", en: "Piedmont" }, country: { el: "Ιταλία", en: "Italy" }, grapes: { el: "Moscato", en: "Moscato" }, bottle: 30, glass: 6, takeaway: 14.5 },
    { id: "truffle-hunter-sweet-red", category: "sparkling", subcategory: "sparkling-list", winery: "Truffle Hunter", name: "Truffle Hunter", description: { el: "Κόκκινο, γλυκό", en: "Red, sweet" }, bottle: 30, glass: 6, takeaway: null, needsReview: true },

    { id: "samos-vin-doux", category: "sparkling", subcategory: "sweet-wine", winery: "Samos Vin Doux", name: "Samos Vin Doux", region: { el: "Σάμος", en: "Samos" }, country: { el: "Ελλάδα", en: "Greece" }, bottle: 30, glass: 6, takeaway: null },

    { id: "moet-brut-imperial", category: "champagne", winery: "Moët & Chandon", name: "«Brut Impérial»", region: { el: "A.C. Champagne", en: "A.C. Champagne" }, grapes: { el: "Chardonnay, Pinot Meunier, Pinot Noir", en: "Chardonnay, Pinot Meunier, Pinot Noir" }, bottle: 100, glass: null, takeaway: null },
    { id: "deutz-brut-375", category: "champagne", winery: "Champagne Deutz", name: "«Brut 375ml»", region: { el: "A.C. Champagne", en: "A.C. Champagne" }, grapes: { el: "Chardonnay, Pinot Meunier, Pinot Noir", en: "Chardonnay, Pinot Meunier, Pinot Noir" }, bottle: 55, glass: null, takeaway: 35 },
    { id: "deutz-brut-rose", category: "champagne", winery: "Champagne Deutz", name: "«Brut Rosé»", region: { el: "A.C. Champagne", en: "A.C. Champagne" }, grapes: { el: "Chardonnay, Pinot Noir", en: "Chardonnay, Pinot Noir" }, bottle: 140, glass: null, takeaway: 80 },
    { id: "veuve-clicquot-brut", category: "champagne", winery: "Veuve Clicquot", name: "«Brut»", region: { el: "A.C. Champagne", en: "A.C. Champagne" }, grapes: { el: "Chardonnay, Pinot Noir", en: "Chardonnay, Pinot Noir" }, bottle: 100, glass: null, takeaway: null }
  ],
  platters: [
    { id: "platter-2", name: { el: "Ποικιλία 2 ατόμων", en: "Cheese & Charcuterie Platter for 2" }, price: 20 },
    { id: "platter-4", name: { el: "Ποικιλία 4 ατόμων", en: "Cheese & Charcuterie Platter for 4" }, price: 30 }
  ]
};
