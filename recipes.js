// Kapitel und Rezepte werden gemeinsam in der Buchvorlage dargestellt.
window.CHAPTERS = [
  {
    "id": "plaetzchen",
    "title": "Plätzchen",
    "description": "Kleine Lieblingsstücke für die Keksdose und den Weihnachtsteller."
  },
  {
    "id": "salate",
    "title": "Salate",
    "description": "Frische Schichten, cremige Soßen und Lieblingssalate zum Teilen."
  },
  {
    "id": "herzhaft",
    "title": "Herzhaft",
    "description": "Sättigende Lieblingsgerichte und gemeinsame Essen – vom Teig bis zur Füllung."
  },
  {
    "id": "kuchen",
    "title": "Kuchen",
    "description": "Kuchen und Torten zum Teilen – aus dem Ofen oder aus dem Gefrierfach."
  },
  {
    "id": "suessspeisen",
    "title": "Süßspeisen",
    "description": "Süße Lieblingsgerichte aus der Pfanne und für zwischendurch."
  },
  {
    "id": "getraenke",
    "title": "Getränke",
    "description": "Warme und kalte Lieblingsgetränke für gemütliche Momente."
  }
];

window.RECIPES = [
  {
    "id": "kokosmakronen-sally",
    "title": "Kokosmakronen\n& Kokosbusserl",
    "category": "Plätzchen",
    "description": "Kokosgebäck für die Weihnachtsbäckerei. Die Zubereitung ist kurz in eigenen Worten zusammengefasst; das Original findest du über den Quellenlink.",
    "image": "assets/kokosmakronen.svg",
    "imageAlt": "Illustration von goldgelben Kokosmakronen auf einem grünen Teller",
    "imageCaption": "Eigene Illustration · kein Foto des Originalrezepts",
    "servings": "ca. 80 Stück",
    "ingredientsNote": "Oblaten mit 40 mm Durchmesser",
    "ingredients": [
      {
        "amount": "3",
        "name": "Eiweiß"
      },
      {
        "amount": "1 Prise",
        "name": "Salz"
      },
      {
        "amount": "150 g",
        "name": "Zucker"
      },
      {
        "amount": "4 Tropfen",
        "name": "Bittermandelaroma"
      },
      {
        "amount": "200 g",
        "name": "Kokosraspeln"
      },
      {
        "amount": "80",
        "name": "Oblaten (40 mm)"
      }
    ],
    "meta": [
      "15 Min. Zubereitung",
      "15–18 Min. Backzeit",
      "150 °C Heißluft"
    ],
    "steps": [
      {
        "title": "Ofen & Blech vorbereiten",
        "text": "Den Backofen auf 150 °C Heißluft aufheizen. Ein Blech mit Backfolie auslegen."
      },
      {
        "title": "Die Kokosmasse rühren",
        "text": "Eiweiß und Salz zu festem Schnee aufschlagen. Den Zucker nach und nach zugeben und 6–8 Minuten weiterschlagen, bis keine Zuckerkristalle mehr spürbar sind. Aroma und Kokosraspeln kurz untermischen."
      },
      {
        "title": "Portionieren & backen",
        "text": "Mit einem kleinen Eisportionierer Häufchen auf die Oblaten setzen und auf dem Blech verteilen. 15–18 Minuten backen; die Oberfläche soll hell bleiben."
      },
      {
        "title": "Abkühlen lassen",
        "text": "Die Makronen erst ganz auskühlen lassen und anschließend in einer gut schließenden Keksdose aufbewahren."
      }
    ],
    "tip": "Die Backzeit gilt je Blech. Vor dem Verpacken vollständig auskühlen lassen.",
    "source": {
      "label": "Sallys Welt · Kokosmakronen / Kokosbusserl",
      "url": "https://sallys-blog.de/rezepte/kokosmakronen-kokosbusserl"
    },
    "chapter": "plaetzchen"
  },
  {
    "id": "aperol-spritz-plaetzchen",
    "title": "Aperol-Spritz-Plätzchen",
    "category": "Plätzchen",
    "description": "Orangen-Mürbeteig mit bitterer englischer Orangenmarmelade und orangefarbener Aperol-Glasur. Die Füllung wurde auf deinen Wunsch angepasst.",
    "image": "assets/aperol-plaetzchen.svg",
    "imageAlt": "Eigene Illustration gefüllter runder Plätzchen mit halbseitiger orangefarbener Glasur",
    "imageCaption": "Eigene Illustration nach der Gebäckform im Screenshot",
    "servings": "ca. 25 gefüllte Plätzchen",
    "ingredientsNote": "Je zwei gebackene Kreise ergeben ein gefülltes Plätzchen.",
    "ingredients": [
      {
        "group": "Mürbeteig",
        "amount": "250 g",
        "name": "Mehl"
      },
      {
        "group": "Mürbeteig",
        "amount": "150 g",
        "name": "Butter, kalt"
      },
      {
        "group": "Mürbeteig",
        "amount": "80 g",
        "name": "Puderzucker"
      },
      {
        "group": "Mürbeteig",
        "amount": "1",
        "name": "Eigelb"
      },
      {
        "group": "Mürbeteig",
        "amount": "1 Bio-Orange",
        "name": "Abrieb"
      },
      {
        "group": "Mürbeteig",
        "amount": "1 Prise",
        "name": "Salz"
      },
      {
        "group": "Füllung",
        "amount": "Nach Bedarf",
        "name": "Bittere englische Orangenmarmelade"
      },
      {
        "group": "Aperol-Glasur & Dekoration",
        "amount": "120 g",
        "name": "Puderzucker"
      },
      {
        "group": "Aperol-Glasur & Dekoration",
        "amount": "20–25 g",
        "name": "Aperol"
      },
      {
        "group": "Aperol-Glasur & Dekoration",
        "amount": "Etwas",
        "name": "Orangefarbene Lebensmittelfarbe (Gel)"
      },
      {
        "group": "Aperol-Glasur & Dekoration",
        "amount": "Nach Belieben",
        "name": "Abgeriebene Orangenschale zum Dekorieren"
      }
    ],
    "meta": [
      "175 °C Ober-/Unterhitze",
      "8–12 Min. Backzeit",
      "45 Min. Teigkühlung"
    ],
    "steps": [
      {
        "title": "Mürbeteig herstellen",
        "text": "Mehl, kalte Butter, Puderzucker, Eigelb, Orangenabrieb und Salz zu einem glatten Teig verkneten. In Frischhaltefolie wickeln und etwa 45 Minuten kalt stellen."
      },
      {
        "title": "Ausrollen & ausstechen",
        "text": "Den Teig auf einer leicht bemehlten Arbeitsfläche ausrollen und Kreise ausstechen."
      },
      {
        "title": "Die Plätzchen backen",
        "text": "Die Kreise auf ein mit Backpapier belegtes Blech legen. Bei 175 °C Ober-/Unterhitze etwa 8–12 Minuten backen und danach vollständig auskühlen lassen."
      },
      {
        "title": "Die Plätzchen füllen",
        "text": "Bittere englische Orangenmarmelade auf die Hälfte der vollständig ausgekühlten Plätzchen streichen. Jeweils ein zweites Plätzchen auflegen und behutsam zusammendrücken."
      },
      {
        "title": "Glasur mischen",
        "text": "120 g Puderzucker mit 20–25 g Aperol glatt rühren und mit etwas orangefarbener Gel-Lebensmittelfarbe einfärben. Die Glasur soll dickflüssig sein; ist sie zu dünn, etwas Puderzucker ergänzen."
      },
      {
        "title": "Glasieren & dekorieren",
        "text": "Die gefüllten Plätzchen jeweils zur Hälfte in die Aperol-Glasur tauchen. Mit Orangenschale dekorieren und die Glasur trocknen lassen. Hinweis: Der letzte Satz ist im Screenshot abgeschnitten; dieser Abschluss ist sinngemäß ergänzt."
      }
    ],
    "tip": "Die Marmeladenfüllung ersetzt die ursprüngliche Aperol-Ganache. Eine genaue Marmeladenmenge ist nicht angegeben. Die ungebackene Aperol-Glasur enthält Alkohol.",
    "source": {
      "label": "foodwerk.de · Aperol Spritz Plätzchen (bereitgestellte Screenshots)",
      "note": "Aus drei Screenshots übertragen und vom Nutzer angepasst: bittere englische Orangenmarmelade statt Aperol-Ganache. Ein direkter Beitragslink liegt nicht vor; der abgeschnittene Abschluss ist am letzten Schritt gekennzeichnet."
    },
    "chapter": "plaetzchen"
  },
  {
    "id": "zitronenkekse-lemon-curd",
    "title": "Zitronenkekse\nmit Lemon Curd",
    "category": "Plätzchen",
    "description": "Zarter Mürbeteig mit Zitronenfüllung und weißer Schokolade. Nach Sallys Welt, in eigenen Worten zusammengefasst.",
    "image": "assets/zitronenkekse.svg",
    "imageAlt": "Eigene Illustration runder Doppelkekse mit gelber Lemon-Curd-Füllung und weißer Schokoladendekoration",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "1 Rezeptmenge",
    "ingredientsNote": "Stückzahl abhängig vom Ausstecher. Fertiges Lemon Curd verwenden.",
    "ingredients": [
      {
        "group": "1-2-3-Mürbeteig",
        "amount": "100 g",
        "name": "Zucker"
      },
      {
        "group": "1-2-3-Mürbeteig",
        "amount": "200 g",
        "name": "Butter, kalt"
      },
      {
        "group": "1-2-3-Mürbeteig",
        "amount": "300 g",
        "name": "Mehl"
      },
      {
        "group": "1-2-3-Mürbeteig",
        "amount": "1 Prise",
        "name": "Salz"
      },
      {
        "group": "1-2-3-Mürbeteig",
        "amount": "1 TL",
        "name": "Vanilleextrakt"
      },
      {
        "group": "Füllung & Dekoration",
        "amount": "150 g",
        "name": "Lemon Curd"
      },
      {
        "group": "Füllung & Dekoration",
        "amount": "5 g",
        "name": "Süßer Schnee"
      },
      {
        "group": "Füllung & Dekoration",
        "amount": "30 g",
        "name": "Weiße Schokolade"
      }
    ],
    "meta": [
      "60 Min. Zubereitung",
      "10–15 Min. Backzeit",
      "180 °C Heißluft",
      "3 Std. Kühlzeit laut Übersicht"
    ],
    "steps": [
      {
        "title": "Teig kühlen",
        "text": "Teigzutaten kurz verkneten, abdecken und 1–2 Stunden oder über Nacht kalt stellen."
      },
      {
        "title": "Kreise ausstechen",
        "text": "Kurz durchkneten, auf wenig Mehl 5 mm dick ausrollen. Kreise ausstechen; die Hälfte zusätzlich lochen. Auf Backfolie legen. Weitere 30 Minuten kühlen, alternativ 15 Minuten einfrieren."
      },
      {
        "title": "Backen",
        "text": "Bei vorgeheizten 180 °C Heißluft 10–15 Minuten backen, bis die Ränder leicht bräunen. Gelochte Deckel brauchen 1–2 Minuten weniger. Alternativ blechweise bei 200 °C Ober-/Unterhitze backen. Abkühlen lassen."
      },
      {
        "title": "Füllen & verzieren",
        "text": "Lemon Curd lauwarm erwärmen, dünn auf Böden spritzen. Deckel aufsetzen und Löcher nachfüllen. Schokolade schmelzen, darüberträufeln und mit süßem Schnee bestreuen."
      }
    ],
    "tip": "Laut Sally in geschlossener Dose mit Backpapier zwischen den Schichten lagern und innerhalb etwa einer Woche verzehren.",
    "source": {
      "label": "Sallys Welt · Zitronenkekse mit Lemon Curd",
      "url": "https://sallys-blog.de/rezepte/zitronenkekse-mit-lemon-curd"
    },
    "chapter": "plaetzchen"
  },
  {
    "id": "vanillekipferl-sally",
    "title": "Vanillekipferl",
    "category": "Plätzchen",
    "description": "Zarte Mandelhörnchen mit Vanille-Puderzucker. Nach Sallys Welt, in eigenen Worten zusammengefasst.",
    "image": "assets/vanillekipferl.svg",
    "imageAlt": "Eigene Illustration von mit Puderzucker bestäubten Vanillekipferln auf einem grünen Teller",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "1 Rezeptmenge",
    "ingredientsNote": "Stückzahl abhängig von der Größe der Kipferl.",
    "ingredients": [
      {
        "group": "Teig",
        "amount": "125 g",
        "name": "Mehl"
      },
      {
        "group": "Teig",
        "amount": "100 g",
        "name": "Butter"
      },
      {
        "group": "Teig",
        "amount": "50 g",
        "name": "Mandeln, gemahlen"
      },
      {
        "group": "Teig",
        "amount": "40 g",
        "name": "Zucker"
      },
      {
        "group": "Teig",
        "amount": "1 Prise",
        "name": "Salz"
      },
      {
        "group": "Teig",
        "amount": "1 TL",
        "name": "Vanilleextrakt"
      },
      {
        "group": "Zum Bestreuen",
        "amount": "125 g",
        "name": "Puderzucker"
      },
      {
        "group": "Zum Bestreuen",
        "amount": "1",
        "name": "Vanilleschote"
      }
    ],
    "meta": [
      "45 Min. Zubereitung",
      "10–12 Min. Backzeit",
      "160 °C Heißluft",
      "2,5 Std. Kühlzeit laut Übersicht"
    ],
    "steps": [
      {
        "title": "Teig vorbereiten",
        "text": "Teigzutaten kurz verkneten, abdecken und mindestens 1–2 Stunden oder über Nacht kalt stellen."
      },
      {
        "title": "Kipferl formen",
        "text": "Kurz durchkneten, eine 4 cm dicke Rolle formen und 2 cm breite Stücke abschneiden. Zu Kugeln, dann zu 10–12 cm langen Strängen rollen. Die Mitte dicker lassen, die Spitzen nicht zu dünn formen. Zu Hörnchen biegen und mit Abstand auf ein Blech mit Backfolie legen."
      },
      {
        "title": "Kühlen & backen",
        "text": "Weitere 30 Minuten kühlen, alternativ 15 Minuten einfrieren. Bei vorgeheizten 160 °C Heißluft 10–12 Minuten leicht bräunen. Alternativ blechweise bei 180 °C Ober-/Unterhitze backen."
      },
      {
        "title": "Mit Vanille bestreuen",
        "text": "Vanilleschote längs öffnen, Mark auskratzen und mit Puderzucker vermischen. Die noch warmen Kipferl auf dem Blech großzügig damit bestäuben. Vollständig auskühlen lassen, vorsichtig abklopfen und luftdicht verpacken."
      }
    ],
    "tip": "Übrigen Vanille-Puderzucker für weitere Plätzchen aufheben.",
    "source": {
      "label": "Sallys Welt · Vanillekipferl",
      "url": "https://sallys-blog.de/rezepte/vanillekipferl"
    },
    "chapter": "plaetzchen"
  },
  {
    "id": "kaffeetaler-sally",
    "title": "Kaffeetaler",
    "category": "Plätzchen",
    "description": "Kaffee-Mürbeteig mit zweifarbiger Espressoglasur und Mokkabohnen. Nach Sallys Welt, in eigenen Worten zusammengefasst.",
    "image": "assets/kaffeetaler.svg",
    "imageAlt": "Eigene Illustration runder Kaffeetaler mit heller Glasur, dunklen Streifen und Mokkabohnen",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "20 Stück",
    "ingredientsNote": "Mengen aus Sallys Einzelrezept für Kaffeetaler.",
    "ingredients": [
      {
        "group": "1-2-3-Mürbeteig",
        "amount": "100 g",
        "name": "Zucker"
      },
      {
        "group": "1-2-3-Mürbeteig",
        "amount": "200 g",
        "name": "Butter"
      },
      {
        "group": "1-2-3-Mürbeteig",
        "amount": "300 g",
        "name": "Mehl"
      },
      {
        "group": "1-2-3-Mürbeteig",
        "amount": "1 Prise",
        "name": "Salz"
      },
      {
        "group": "1-2-3-Mürbeteig",
        "amount": "0,5 TL",
        "name": "Vanilleextrakt"
      },
      {
        "group": "1-2-3-Mürbeteig",
        "amount": "25 g",
        "name": "Pulverkaffee"
      },
      {
        "group": "1-2-3-Mürbeteig",
        "amount": "1 Prise",
        "name": "Tonkabohne, gerieben"
      },
      {
        "group": "Dekoration",
        "amount": "250 g",
        "name": "Puderzucker"
      },
      {
        "group": "Dekoration",
        "amount": "1",
        "name": "Espresso, nach Konsistenz dosieren"
      },
      {
        "group": "Dekoration",
        "amount": "1 TL",
        "name": "Kakao"
      },
      {
        "group": "Dekoration",
        "amount": "100 g",
        "name": "Mokkabohnen"
      }
    ],
    "meta": [
      "60 Min. Zubereitung",
      "8–12 Min. Backzeit",
      "180 °C Ober-/Unterhitze",
      "Mind. 1 Std. + 30 Min. Kühlung"
    ],
    "steps": [
      {
        "title": "Teig zubereiten",
        "text": "Zucker und Butter verrühren. Mehl, Salz, Vanille, Pulverkaffee und Tonka zugeben und zügig verkneten. Abgedeckt mindestens 1 Stunde kalt stellen."
      },
      {
        "title": "Ausstechen & kühlen",
        "text": "Kurz durchkneten, auf wenig Mehl 5 mm dick ausrollen und ausstechen. Auf Backfolie legen und weitere 30 Minuten kühlen."
      },
      {
        "title": "Backen",
        "text": "Im vorgeheizten Ofen bei 180 °C Ober-/Unterhitze 8–12 Minuten backen. Vollständig auskühlen lassen."
      },
      {
        "title": "Glasur anrühren",
        "text": "Puderzucker mit portionsweise zugegebenem Espresso dickflüssig anrühren. Ein Viertel der Glasur mit Kakao dunkel färben."
      },
      {
        "title": "Dekorieren",
        "text": "Helle Glasur aufstreichen. Dunkle Glasur aus einem Beutel mit abgeschnittener Spitze in Streifen darübergeben, nach Wunsch mit einem Zahnstocher Muster ziehen. Mokkabohnen auflegen und Glasur fest werden lassen."
      }
    ],
    "tip": "Espresso schrittweise einrühren, damit die Glasur nicht zu dünn wird.",
    "source": {
      "label": "Sallys Welt · Bunter Plätzchen-Teller / Kaffeetaler",
      "url": "https://sallys-blog.de/rezepte/kaffeetaler"
    },
    "chapter": "plaetzchen"
  },
  {
    "id": "nuernberger-lebkuchen-sally",
    "title": "Nürnberger\nLebkuchen",
    "category": "Plätzchen",
    "description": "Klassische Nusslebkuchen auf Oblaten, pur oder glasiert. Nach Sallys Welt, in eigenen Worten zusammengefasst.",
    "image": "assets/lebkuchen.svg",
    "imageAlt": "Eigene Illustration runder Lebkuchen mit Zitronenguss und dunkler Schokoladenglasur",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "24 Stück",
    "ingredientsNote": "Oblaten mit 90 mm Durchmesser. Dekoration nach Wahl.",
    "ingredients": [
      {
        "group": "Lebkuchenmasse",
        "amount": "250 g",
        "name": "Mandeln"
      },
      {
        "group": "Lebkuchenmasse",
        "amount": "250 g",
        "name": "Haselnüsse"
      },
      {
        "group": "Lebkuchenmasse",
        "amount": "200 g",
        "name": "Orangeat"
      },
      {
        "group": "Lebkuchenmasse",
        "amount": "200 g",
        "name": "Zitronat"
      },
      {
        "group": "Lebkuchenmasse",
        "amount": "6",
        "name": "Eier"
      },
      {
        "group": "Lebkuchenmasse",
        "amount": "180 g",
        "name": "Brauner Zucker"
      },
      {
        "group": "Lebkuchenmasse",
        "amount": "40 g",
        "name": "Honig"
      },
      {
        "group": "Lebkuchenmasse",
        "amount": "1 TL",
        "name": "Zimt"
      },
      {
        "group": "Lebkuchenmasse",
        "amount": "0,25 TL",
        "name": "Muskatnuss, gerieben"
      },
      {
        "group": "Lebkuchenmasse",
        "amount": "0,25 TL",
        "name": "Salz"
      },
      {
        "group": "Lebkuchenmasse",
        "amount": "1 Prise",
        "name": "Kardamom"
      },
      {
        "group": "Lebkuchenmasse",
        "amount": "0,5 TL",
        "name": "Nelken, gemahlen"
      },
      {
        "group": "Lebkuchenmasse",
        "amount": "1 TL",
        "name": "Vanilleextrakt"
      },
      {
        "group": "Lebkuchenmasse",
        "amount": "20 g",
        "name": "Ingwer, frisch oder gemahlen"
      },
      {
        "group": "Lebkuchenmasse",
        "amount": "24",
        "name": "Oblaten (90 mm)"
      },
      {
        "group": "Zitronenguss · nach Wahl",
        "amount": "150 g",
        "name": "Puderzucker"
      },
      {
        "group": "Zitronenguss · nach Wahl",
        "amount": "3 EL",
        "name": "Zitronensaft"
      },
      {
        "group": "Schokoladenglasur · nach Wahl",
        "amount": "200 g",
        "name": "Zartbitterkuvertüre"
      }
    ],
    "meta": [
      "25 Min. Zubereitung",
      "20–25 Min. Backzeit",
      "150 °C Ober-/Unterhitze"
    ],
    "steps": [
      {
        "title": "Masse herstellen",
        "text": "Nüsse, Orangeat und Zitronat fein mahlen. Eier, Zucker und Honig 4–5 Minuten schaumig schlagen. Gemahlenes und die übrigen Massezutaten außer Oblaten kurz einrühren."
      },
      {
        "title": "Auf Oblaten setzen",
        "text": "Ofen auf 150 °C Ober-/Unterhitze vorheizen. Masse portionsweise auf Oblaten geben. Mit feuchten Fingern kuppelförmig glätten, dabei 0,5 cm Rand lassen. Auf Backfolie mit Abstand verteilen."
      },
      {
        "title": "Backen",
        "text": "20–25 Minuten hellbraun backen. Für Zitronenguss lauwarm, für Schokolade vollständig auf einem Gitter abkühlen lassen."
      },
      {
        "title": "Glasur wählen",
        "text": "Für Zitronenguss Puderzucker und Saft verrühren, lauwarme Lebkuchen bestreichen. Für Schokoglasur zwei Drittel der gehackten Kuvertüre über warmem Wasser schmelzen. Vom Wasserbad nehmen, Rest einrühren und abgekühlte Lebkuchen bestreichen. Fest werden lassen."
      }
    ],
    "tip": "Auch pur servierbar. Nach dem Auskühlen luftdicht verpacken.",
    "source": {
      "label": "Sallys Welt · Nürnberger Lebkuchen – klassisch",
      "url": "https://sallys-blog.de/rezepte/lebkuchen-rezept-nurnberger-lebkuchen-klassisch"
    },
    "chapter": "plaetzchen"
  },
  {
    "id": "zimtsterne-sally",
    "title": "Zimtsterne",
    "category": "Plätzchen",
    "description": "Mandelsterne mit Zimt und weißem Eiweißguss. Nach Sallys Welt, in eigenen Worten zusammengefasst.",
    "image": "assets/zimtsterne.svg",
    "imageAlt": "Eigene Illustration von Zimtsternen mit weißem Guss auf einem grünen Teller",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "25 Stück",
    "ingredientsNote": "Puderzucker zusätzlich für die Arbeitsfläche bereithalten.",
    "ingredients": [
      {
        "group": "Teig",
        "amount": "500 g",
        "name": "Mandeln, gemahlen"
      },
      {
        "group": "Teig",
        "amount": "300 g",
        "name": "Puderzucker"
      },
      {
        "group": "Teig",
        "amount": "2",
        "name": "Eiweiß"
      },
      {
        "group": "Teig",
        "amount": "2 TL",
        "name": "Zimt"
      },
      {
        "group": "Teig",
        "amount": "2 EL",
        "name": "Mandelsirup"
      },
      {
        "group": "Eiweißguss",
        "amount": "1",
        "name": "Eiweiß"
      },
      {
        "group": "Eiweißguss",
        "amount": "125 g",
        "name": "Puderzucker"
      }
    ],
    "meta": [
      "20 Min. Zubereitung",
      "20 Min. Ruhezeit",
      "10–15 Min. Backzeit",
      "150 °C Ober-/Unterhitze"
    ],
    "steps": [
      {
        "title": "Teig kneten",
        "text": "Mandeln und Puderzucker mischen. Übrige Teigzutaten kurz unterkneten und den festen Teig etwa 20 Minuten ruhen lassen."
      },
      {
        "title": "Guss aufschlagen",
        "text": "Das Eiweiß für den Guss steif schlagen. Puderzucker zugeben und etwa 2 Minuten weiter aufschlagen."
      },
      {
        "title": "Sterne ausstechen",
        "text": "Ofen auf 150 °C Ober-/Unterhitze vorheizen. Teig auf einer mit Puderzucker bestreuten Matte 1 cm dick ausrollen. Sterne ausstechen und auf ein Blech mit Backfolie legen."
      },
      {
        "title": "Bestreichen & backen",
        "text": "Sterne mit dem Guss bestreichen und 10–15 Minuten backen. Die Oberfläche soll hell bleiben. Vollständig auskühlen lassen und luftdicht verpacken."
      }
    ],
    "tip": "Laut Sally werden die Sterne nach einigen Tagen weicher.",
    "source": {
      "label": "Sallys Welt · Zimtsterne",
      "url": "https://sallys-blog.de/rezepte/zimtsterne"
    },
    "chapter": "plaetzchen"
  },
  {
    "id": "schokoladenschnitten",
    "title": "Schokoladenschnitten",
    "category": "Plätzchen",
    "description": "Schokoladenmasse zwischen großen Oblaten, nach deiner handschriftlichen Rezeptseite. Übertragen wurde die Grundmenge ohne die blassen Bleistift-Hochrechnungen.",
    "image": "assets/schokoladenschnitten.svg",
    "imageAlt": "Eigene Illustration rautenförmiger Schokoladenschnitten zwischen Oblaten mit bunten Streuseln",
    "imageCaption": "Eigene Illustration · nach handschriftlicher Vorlage",
    "servings": "1 Rezeptmenge",
    "ingredientsNote": "6 rechteckige Oblaten, etwa 12 × 20 cm. Stückzahl abhängig von der Schnittgröße.",
    "ingredients": [
      {
        "amount": "125 g",
        "name": "Blockschokolade"
      },
      {
        "amount": "125 g",
        "name": "Zucker"
      },
      {
        "amount": "1 Päckchen",
        "name": "Vanillinzucker"
      },
      {
        "amount": "3",
        "name": "Eigelb"
      },
      {
        "amount": "1",
        "name": "Ei"
      },
      {
        "amount": "125 g",
        "name": "Palmin (Pflanzenfett)"
      },
      {
        "amount": "6",
        "name": "Oblaten (ca. 12 × 20 cm)"
      },
      {
        "amount": "Nach Bedarf",
        "name": "Bunte Streusel zum Bestreuen"
      }
    ],
    "meta": [
      "Ca. 5 Min. Kochzeit",
      "Vollständig erkalten lassen"
    ],
    "steps": [
      {
        "title": "Schokolade schmelzen",
        "text": "Die Blockschokolade zerlaufen lassen."
      },
      {
        "title": "Masse verrühren",
        "text": "Schokolade, Zucker, Vanillinzucker, Eigelb und Ei gut verrühren. Das Pflanzenfett schmelzen und dazugeben."
      },
      {
        "title": "Vorsichtig kochen",
        "text": "Alles zusammen etwa 5 Minuten kochen lassen. Die Vorlage warnt ausdrücklich vor dem Anbrennen; die Masse dabei sorgfältig rühren."
      },
      {
        "title": "Oblaten bestreichen",
        "text": "Die Masse noch heiß auf die Oblaten streichen. Ober- und Unterseite mit bunten Streuseln bestreuen. Die Vorlage nennt keine genaue Schichtaufteilung; die Illustration zeigt eine mögliche Anordnung."
      },
      {
        "title": "In Rauten schneiden",
        "text": "Vollständig erkalten lassen und danach in Rauten schneiden."
      }
    ],
    "tip": "Lesart der Vorlage: jeweils 125 g Schokolade, Zucker und Palmin. Die blassen Zusatzmengen wurden als Hochrechnung verstanden und nicht übernommen.",
    "source": {
      "label": "Handschriftliche Rezeptseite · vom Nutzer bereitgestellt",
      "note": "Ohne bekannten Verfasser oder externen Link. Unklare Schichtaufteilung ist am Arbeitsschritt kenntlich gemacht."
    },
    "chapter": "plaetzchen"
  },
  {
    "id": "schichtsalat-thunfischsosse",
    "title": "Schichtsalat mit\nThunfischsoße",
    "chapter": "salate",
    "category": "Salate",
    "description": "Salat, Tomaten, Schinken, Gurke und Ei in Schichten, dazu eine cremige Thunfischsoße. Nach deiner fotografierten Rezeptseite.",
    "image": "assets/schichtsalat.svg",
    "imageAlt": "Eigene Illustration einer Glasschüssel mit geschichtetem Salat, Gemüse, Schinken, Ei und heller Soße",
    "imageCaption": "Eigene Illustration · kein Foto des Originalrezepts",
    "servings": "4 Personen",
    "ingredientsNote": "Zutaten für Salat und Soße getrennt bereitstellen.",
    "ingredients": [
      {
        "group": "Salat",
        "amount": "1 kleiner",
        "name": "Eisbergsalat"
      },
      {
        "group": "Salat",
        "amount": "5",
        "name": "Tomaten"
      },
      {
        "group": "Salat",
        "amount": "300 g",
        "name": "Gekochter Schinken"
      },
      {
        "group": "Salat",
        "amount": "1",
        "name": "Mini-Salatgurke"
      },
      {
        "group": "Salat",
        "amount": "4",
        "name": "Eier"
      },
      {
        "group": "Salat",
        "amount": "1 Bund",
        "name": "Frühlingszwiebeln"
      },
      {
        "group": "Thunfischsoße",
        "amount": "150 g",
        "name": "Thunfisch natur (Dose)"
      },
      {
        "group": "Thunfischsoße",
        "amount": "2",
        "name": "Knoblauchzehen"
      },
      {
        "group": "Thunfischsoße",
        "amount": "1 Zitrone",
        "name": "Saft"
      },
      {
        "group": "Thunfischsoße",
        "amount": "375 ml",
        "name": "Mayonnaise"
      },
      {
        "group": "Thunfischsoße",
        "amount": "200 g",
        "name": "Joghurt"
      },
      {
        "group": "Thunfischsoße",
        "amount": "150 g",
        "name": "Crème fraîche"
      },
      {
        "group": "Thunfischsoße",
        "amount": "Nach Geschmack",
        "name": "Salz und Pfeffer"
      }
    ],
    "meta": [
      "10 Min. Eier kochen",
      "Gekühlt durchziehen lassen"
    ],
    "steps": [
      {
        "title": "Salat & Gemüse vorbereiten",
        "text": "Eisbergsalat vierteln, den Strunk entfernen, putzen, waschen und trocken schleudern. In feine Streifen schneiden. Tomaten waschen, halbieren und fein würfeln. Gurke waschen und würfeln; Frühlingszwiebeln putzen, waschen und in feine Ringe schneiden."
      },
      {
        "title": "Schinken & Eier würfeln",
        "text": "Schinken würfeln. Eier in etwa 10 Minuten hart kochen, pellen und würfeln."
      },
      {
        "title": "In die Schüssel schichten",
        "text": "Eisbergsalat, Tomaten, Schinken, Gurke, Eier und Frühlingszwiebeln in dieser Reihenfolge in eine große Glasschüssel schichten."
      },
      {
        "title": "Thunfischsoße zubereiten",
        "text": "Thunfisch abtropfen lassen. Knoblauch schälen und fein hacken. Beides mit Zitronensaft fein pürieren. Mit Mayonnaise, Joghurt und Crème fraîche verrühren; mit Salz und Pfeffer abschmecken."
      },
      {
        "title": "Kalt stellen",
        "text": "Die Soße über den Schichtsalat geben und gekühlt gut durchziehen lassen. Eine genaue Dauer nennt die Vorlage nicht."
      }
    ],
    "tip": "Am rechten Bildrand sind einige Wortenden der Vorbereitung und Soßenzubereitung abgeschnitten; diese Handgriffe wurden sinngemäß vervollständigt.",
    "source": {
      "label": "Fotografierte Rezeptseite · Schichtsalat mit Thunfischsoße",
      "note": "Vom Nutzer bereitgestellt; Buch und Verfasser sind nicht erkennbar. Die Zutatenmengen wurden aus dem Foto übertragen, ohne erfundenen Quellenlink."
    }
  },
  {
    "id": "tortilla-teig",
    "title": "Tortilla-Teig",
    "chapter": "herzhaft",
    "category": "Herzhaft",
    "menu": "Mexican Diner",
    "description": "Ein flüssiger Tortilla-Teig wie ein Crêpe-Teig aus Weizen- und Maismehl. Grundrezept für unseren Mexican Diner nach der fotografierten Vorlage.",
    "image": "assets/tortilla-teig.svg",
    "imageAlt": "Eigene Illustration eines Stapels dünner goldgelber Tortillas",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "6 Personen",
    "ingredientsNote": "Maismehl verwenden, nicht Maisstärke. Die Vorlage nennt 10 g Salz.",
    "ingredients": [
      {
        "amount": "125 g",
        "name": "Weizenmehl"
      },
      {
        "amount": "125 g",
        "name": "Maismehl"
      },
      {
        "amount": "10 g",
        "name": "Salz"
      },
      {
        "amount": "3 EL",
        "name": "Olivenöl"
      },
      {
        "amount": "350 ml",
        "name": "Wasser"
      }
    ],
    "meta": [
      "15 Min. Zubereitung",
      "1 Std. Ruhezeit im Kühlschrank",
      "Je Seite ca. 1 Min. 30 Sek."
    ],
    "steps": [
      {
        "title": "Teig glatt rühren",
        "text": "Alle Zutaten mit einem elektrischen Rührgerät, Mixer oder Schneebesen zu einem glatten, gleichmäßigen Teig wie für Crêpes verrühren. Es sollen keine Klümpchen bleiben."
      },
      {
        "title": "Eine Stunde ruhen lassen",
        "text": "Den Teig in eine Schüssel geben und 1 Stunde im Kühlschrank ruhen lassen."
      },
      {
        "title": "Tortillas ausbacken",
        "text": "Je Tortilla 2 EL Teig abmessen und auf die Kochplatte geben. Von jeder Seite etwa 1 Minute 30 Sekunden backen. Mit dem übrigen Teig ebenso verfahren. Eine Temperaturangabe nennt der abgebildete Abschnitt nicht."
      }
    ],
    "tip": "Das ist ein flüssiger Teig zum Ausbacken, kein Teig zum Ausrollen. Die Vorlage beschreibt die Zubereitung auf einer Kochplatte.",
    "relatedRecipeIds": [
      "rindfleisch-tortillas"
    ],
    "source": {
      "label": "Fotografierte Rezeptseite · Tortilla-Teig, Seite 21",
      "note": "Vom Nutzer bereitgestellt; Buch und Verfasser nicht erkennbar. Mengen und Angaben zur Kochplatte aus dem Foto übertragen."
    }
  },
  {
    "id": "rindfleisch-tortillas",
    "title": "Rindfleisch-\nTortillas",
    "chapter": "herzhaft",
    "category": "Herzhaft",
    "menu": "Mexican Diner",
    "description": "Tortillas mit Rinderfilet, roten Bohnen, Salat, Tomate und Gouda. Zusammen mit dem Tortilla-Grundteig als Mexican Diner servieren.",
    "image": "assets/rindfleisch-tortillas.svg",
    "imageAlt": "Eigene Illustration gefüllter Tortillas mit Rindfleisch, Salat, Tomaten und geriebenem Käse",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "6 Personen",
    "ingredientsNote": "Tomatensauce und Tortilla-Teig werden in der Vorlage separat referenziert. Der Teig ist unten verlinkt; das Saucenrezept ist nicht abgebildet.",
    "ingredients": [
      {
        "group": "Füllung",
        "amount": "250 g",
        "name": "Rinderfilet"
      },
      {
        "group": "Füllung",
        "amount": "25 cl (250 ml)",
        "name": "Fleischbouillon"
      },
      {
        "group": "Füllung",
        "amount": "1 Dose (225 g)",
        "name": "Pürierte rote Bohnen (Frijoles refritos)"
      },
      {
        "group": "Füllung",
        "amount": "1 (ca. 200 g)",
        "name": "Fleischtomate"
      },
      {
        "group": "Füllung",
        "amount": "6",
        "name": "Salatblätter, z. B. Kopf-, Romanasalat oder Eisbergsalat"
      },
      {
        "group": "Füllung",
        "amount": "80 g",
        "name": "Mittelalter Gouda"
      },
      {
        "group": "Füllung",
        "amount": "Nach Geschmack",
        "name": "Salz"
      },
      {
        "group": "Zum Füllen & Servieren",
        "amount": "1 Rezeptmenge",
        "name": "Tortilla-Teig für 6 Personen (unten verlinkt)"
      },
      {
        "group": "Zum Füllen & Servieren",
        "amount": "Nach Bedarf",
        "name": "Tomatensauce (separates Rezept fehlt im Foto)"
      },
      {
        "group": "Zum Füllen & Servieren",
        "amount": "Nach Belieben",
        "name": "Guacamole oder feine Avocadostreifen"
      },
      {
        "group": "Bohnenpüree · Alternative zum fertigen Püree",
        "amount": "1 Dose (225 g Abtropfgewicht)",
        "name": "Rote Bohnen, statt des fertigen Bohnenpürees"
      },
      {
        "group": "Bohnenpüree · Alternative zum fertigen Püree",
        "amount": "1 kleine",
        "name": "Zwiebel"
      },
      {
        "group": "Bohnenpüree · Alternative zum fertigen Püree",
        "amount": "2",
        "name": "Knoblauchzehen"
      },
      {
        "group": "Bohnenpüree · Alternative zum fertigen Püree",
        "amount": "Nach Geschmack",
        "name": "Salz und Chilipulver"
      }
    ],
    "meta": [
      "Ca. 30 Min. Fleisch garen",
      "Tortilla-Teig: 1 Std. Ruhezeit einplanen"
    ],
    "steps": [
      {
        "title": "Rindfleisch garen",
        "text": "Rinderfilet mit der Fleischbouillon in einen Topf geben, aufkochen und bei mittlerer Hitze zugedeckt etwa 30 Minuten garen. Herausnehmen, abkühlen lassen, in feine Scheiben schneiden und salzen."
      },
      {
        "title": "Gemüse & Käse vorbereiten",
        "text": "Salatblätter waschen, putzen und klein schneiden. Die Tomate blanchieren, häuten, entkernen und fein würfeln. Gouda reiben. Füllungszutaten, Tomatensauce und Bohnenpüree in Schüsseln bereitstellen."
      },
      {
        "title": "Optional: Bohnenpüree selbst machen",
        "text": "Nur wenn kein fertiges Püree verwendet wird: Bohnen abgießen, dabei die Hälfte der Dosenflüssigkeit auffangen. Bohnen mit dieser Flüssigkeit pürieren. Zwiebel schälen, hacken und glasig dünsten. Knoblauch schälen und hacken. Mit dem Püree zur Zwiebel geben, bei kleiner Hitze etwa 5 Minuten köcheln und mit Salz und Chilipulver abschmecken. Ein Fett und dessen Menge zum Dünsten sind im Foto nicht genannt."
      },
      {
        "title": "Tortillas füllen",
        "text": "Tortillas nach dem verlinkten Grundrezept backen. Eine Seite mit Bohnenpüree bestreichen. Etwas Fleisch, Salat und Tomaten darauf verteilen, mit Tomatensauce beträufeln und Käse darüberstreuen. Der Lichtreflex verdeckt im Foto einzelne Wortteile dieses Schritts; sie wurden sinngemäß ergänzt."
      },
      {
        "title": "Falten & servieren",
        "text": "Tortillas zweimal falten oder aufrollen und mit den Fingern essen. Dazu Guacamole oder feine Avocadostreifen reichen."
      }
    ],
    "tip": "Gouda kann laut Vorlage durch Cheddar ersetzt werden. Das Rezept für die Tomatensauce fehlt auf dem Foto; dafür wurde keine Anleitung erfunden.",
    "relatedRecipeIds": [
      "tortilla-teig"
    ],
    "source": {
      "label": "Fotografierte Rezeptseite · Seite 21",
      "note": "Vom Nutzer bereitgestellt. Buch und Verfasser nicht erkennbar; die Tomatensauce wird auf der Vorlage separat referenziert und ist nicht abgebildet."
    }
  },
  {
    "id": "sushi-bowl-lachs-garnelen",
    "title": "Sushi-Bowl mit\nLachs & Garnelen",
    "chapter": "herzhaft",
    "category": "Herzhaft",
    "description": "Sushi-Reis mit Räucherlachs, gebratenen Garnelen, Gurke und Avocado. Dazu Sriracha-Mayonnaise, Nori und Sesam.",
    "image": "assets/sushi-bowl.svg",
    "imageAlt": "Eigene Illustration einer Bowl mit Reis, Lachs, Garnelen, Gurke und Avocado",
    "imageCaption": "Eigene Illustration · kein Foto des fertigen Gerichts",
    "servings": "5 Personen",
    "ingredientsNote": "Die Wassermenge richtet sich laut Vorlage nach dem Volumen des Reises, nicht nach dessen Gewicht.",
    "ingredients": [
      {
        "group": "Reis",
        "amount": "400 g",
        "name": "Sushi-Reis"
      },
      {
        "group": "Reis",
        "amount": "Gleiches Volumen wie der Reis",
        "name": "Kaltes Wasser"
      },
      {
        "group": "Reis",
        "amount": "2 EL",
        "name": "Reisessig"
      },
      {
        "group": "Belag",
        "amount": "200 g",
        "name": "Räucherlachs"
      },
      {
        "group": "Belag",
        "amount": "Ca. 30",
        "name": "Garnelen (6 pro Person)"
      },
      {
        "group": "Belag",
        "amount": "2",
        "name": "Gurken"
      },
      {
        "group": "Belag",
        "amount": "2",
        "name": "Avocados"
      },
      {
        "group": "Belag",
        "amount": "Nach Bedarf",
        "name": "Noriblätter"
      },
      {
        "group": "Sauce & Abschluss",
        "amount": "Ca. 4 EL",
        "name": "Mayonnaise"
      },
      {
        "group": "Sauce & Abschluss",
        "amount": "Nach Geschmack",
        "name": "Sriracha-Sauce"
      },
      {
        "group": "Sauce & Abschluss",
        "amount": "Nach Geschmack",
        "name": "Sojasauce"
      },
      {
        "group": "Sauce & Abschluss",
        "amount": "Zum Bestreuen",
        "name": "Sesam"
      }
    ],
    "meta": [
      "15 Min. Reis köcheln",
      "10 Min. Reis ruhen lassen"
    ],
    "steps": [
      {
        "title": "Reis kochen",
        "text": "Sushi-Reis gründlich waschen. Mit dem gleichen Volumen kaltem Wasser und dem Reisessig aufkochen. 15 Minuten köcheln lassen und anschließend 10 Minuten ruhen lassen."
      },
      {
        "title": "Garnelen braten",
        "text": "Garnelen in einer Pfanne anbraten und durchgaren."
      },
      {
        "title": "Gemüse vorbereiten",
        "text": "Gurken und Avocados klein schneiden. Noriblätter in Stücke schneiden."
      },
      {
        "title": "Sauce anrühren",
        "text": "Mayonnaise mit Sriracha-Sauce nach Geschmack vermengen."
      },
      {
        "title": "Bowls anrichten",
        "text": "Reis auf die Schalen verteilen und mit etwas Sojasauce abschmecken. Gurke, Avocado, Garnelen und Räucherlachs darauf anrichten. Nori darübergeben, mit der Sriracha-Mayonnaise beträufeln und mit Sesam bestreuen."
      }
    ],
    "tip": "Die Schärfe der Sriracha-Mayonnaise lässt sich beim Anrühren nach Geschmack dosieren.",
    "source": {
      "label": "Eigenes Rezept aus einer E-Mail",
      "note": "Aus der vom Nutzer ausgewählten Rezeptmail übertragen."
    }
  },
  {
    "id": "avocado-bacon-egg-burger",
    "title": "Avocado-Bacon-\nEgg-Burger",
    "chapter": "herzhaft",
    "category": "Herzhaft",
    "description": "Burger mit Rindfleisch, knusprigem Bacon, Spiegelei und Avocado. Dazu eine cremige Limetten-Aioli, nach Wunsch mit Chipotle.",
    "image": "assets/avocado-bacon-egg-burger.svg",
    "imageAlt": "Eigene Illustration eines Burgers mit Rindfleisch, Käse, Bacon, Spiegelei und Avocadoscheiben",
    "imageCaption": "Eigene Illustration · kein Foto des fertigen Gerichts",
    "servings": "3 Personen",
    "ingredientsNote": "Für drei Burger. Limettensaft für die Sauce abmessen und etwas zum Beträufeln der Avocado bereithalten.",
    "ingredients": [
      {
        "group": "Burger",
        "amount": "3",
        "name": "Burger-Buns (Brioche oder Sesam)"
      },
      {
        "group": "Burger",
        "amount": "3 à ca. 150 g",
        "name": "Rindfleisch-Patties"
      },
      {
        "group": "Burger",
        "amount": "3 Scheiben",
        "name": "Cheddar oder Monterey Jack"
      },
      {
        "group": "Burger",
        "amount": "6 Scheiben",
        "name": "Bacon"
      },
      {
        "group": "Burger",
        "amount": "3",
        "name": "Eier"
      },
      {
        "group": "Burger",
        "amount": "1 große oder 1½ kleine",
        "name": "Avocado"
      },
      {
        "group": "Burger",
        "amount": "3–4 Blätter",
        "name": "Römersalat oder etwas Rucola"
      },
      {
        "group": "Burger",
        "amount": "1–2",
        "name": "Tomaten, in Scheiben"
      },
      {
        "group": "Burger",
        "amount": "Nach Bedarf",
        "name": "Salz, Pfeffer sowie Öl oder Butter zum Braten"
      },
      {
        "group": "Limetten-Aioli / Chipotle-Mayo",
        "amount": "4½ EL",
        "name": "Mayonnaise"
      },
      {
        "group": "Limetten-Aioli / Chipotle-Mayo",
        "amount": "1½ TL, plus etwas für die Avocado",
        "name": "Limettensaft"
      },
      {
        "group": "Limetten-Aioli / Chipotle-Mayo",
        "amount": "¾ TL oder 1 kleine Zehe",
        "name": "Knoblauchpaste oder fein gehackter Knoblauch"
      },
      {
        "group": "Limetten-Aioli / Chipotle-Mayo",
        "amount": "¾ TL, optional",
        "name": "Chipotle-Chili oder Paprikapulver"
      },
      {
        "group": "Limetten-Aioli / Chipotle-Mayo",
        "amount": "Nach Geschmack",
        "name": "Salz und Pfeffer"
      }
    ],
    "meta": [
      "3 Burger",
      "Patties: ca. 3–4 Min. je Seite"
    ],
    "steps": [
      {
        "title": "Sauce anrühren",
        "text": "Mayonnaise, 1½ TL Limettensaft, Knoblauch und Gewürze verrühren und abschmecken. Chipotle-Chili oder Paprikapulver nach Wunsch zugeben."
      },
      {
        "title": "Bacon knusprig braten",
        "text": "Bacon in einer Pfanne ohne zusätzliches Fett bei mittlerer Hitze knusprig braten. Auf Küchenpapier abtropfen lassen."
      },
      {
        "title": "Patties mit Käse braten",
        "text": "Etwas Öl in einer Pfanne erhitzen und die Patties braten. Die Vorlage nennt etwa 3–4 Minuten je Seite; je nach Dicke weiterbraten, bis das Hackfleisch vollständig durchgegart ist. In der letzten Minute Käse auflegen und schmelzen lassen."
      },
      {
        "title": "Spiegeleier braten",
        "text": "Die Eier in derselben oder einer separaten Pfanne als Spiegeleier braten und mit Salz und Pfeffer würzen."
      },
      {
        "title": "Avocado & Gemüse vorbereiten",
        "text": "Avocado halbieren, entkernen und in Scheiben schneiden. Mit etwas zusätzlichem Limettensaft beträufeln. Salat und Tomatenscheiben bereitlegen."
      },
      {
        "title": "Buns rösten",
        "text": "Burger-Buns halbieren und die Schnittflächen kurz in der Pfanne oder im Ofen rösten."
      },
      {
        "title": "Burger schichten",
        "text": "Die unteren Bun-Hälften mit Sauce bestreichen. Salat, Patty mit Käse, Bacon, Spiegelei, Avocado und Tomate darauf schichten. Die oberen Bun-Hälften ebenfalls mit Sauce bestreichen und aufsetzen."
      }
    ],
    "tip": "Für eine milde Sauce die optionale Chipotle-Chili weglassen oder Paprikapulver verwenden.",
    "source": {
      "label": "Eigenes Rezept aus einer E-Mail",
      "note": "Aus der vom Nutzer ausgewählten Rezeptmail übertragen."
    }
  },
  {
    "id": "blaubeer-eistorte-knusperboden",
    "title": "Blaubeer-Eistorte\nmit Knusperboden",
    "chapter": "kuchen",
    "category": "Kuchen",
    "description": "Vanilleeis und Blaubeeren auf einem knusprigen Schoko-Cornflakes-Boden. Nach Gilla auf Chefkoch, in eigenen Worten zusammengefasst.",
    "image": "assets/blaubeer-eistorte.svg",
    "imageAlt": "Eigene Illustration einer violetten Blaubeer-Eistorte mit hellem Vanilleeis und dunklem Knusperboden",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "1 Torte · Springform Ø 24 cm",
    "ingredientsNote": "Fertiges Vanilleeis verwenden. Kein Backofen erforderlich.",
    "ingredients": [
      {
        "group": "Knusperboden",
        "amount": "200 g",
        "name": "Zartbitterschokolade"
      },
      {
        "group": "Knusperboden",
        "amount": "50 g",
        "name": "Cornflakes"
      },
      {
        "group": "Eisschichten & Beeren",
        "amount": "500 g",
        "name": "Heidelbeeren (Blaubeeren)"
      },
      {
        "group": "Eisschichten & Beeren",
        "amount": "2 EL",
        "name": "Puderzucker"
      },
      {
        "group": "Eisschichten & Beeren",
        "amount": "1½ l",
        "name": "Vanilleeis"
      }
    ],
    "meta": [
      "35 Min. Arbeitszeit",
      "1 Std. Gefrierzeit laut Original",
      "Ohne Backen"
    ],
    "steps": [
      {
        "title": "Knusperboden vorbereiten",
        "text": "Eine Springform mit 24 cm Durchmesser mit Backpapier auslegen. Schokolade über einem Wasserbad schmelzen und Cornflakes untermischen. In der Form verteilen, festdrücken und abkühlen lassen."
      },
      {
        "title": "Beeren & Eis vorbereiten",
        "text": "Blaubeeren verlesen. Etwas mehr als die Hälfte mit dem Puderzucker pürieren. Vanilleeis mit dem Handmixer cremig rühren."
      },
      {
        "title": "Torte schichten",
        "text": "Die Hälfte des Vanilleeises auf den Boden streichen. Die Hälfte des Beerenpürees darauf verteilen. Übriges Eis mit dem restlichen Püree verrühren und als nächste Schicht auftragen."
      },
      {
        "title": "Dekorieren & einfrieren",
        "text": "Die übrigen ganzen Blaubeeren darübergeben. Die Form mit Frischhaltefolie abdecken und die Torte laut Original für 1 Stunde ins Gefrierfach stellen."
      }
    ],
    "tip": "Die Torte wird gefroren fest. Bei Bedarf länger gefrieren lassen, bis sie sich gut schneiden lässt.",
    "source": {
      "label": "Gilla · Chefkoch · Blaubeer-Eistorte mit Knusperboden",
      "url": "https://www.chefkoch.de/rezepte/191211081343346/Blaubeer-Eistorte-mit-Knusperboden.html"
    }
  },
  {
    "id": "passionsfrucht-kaesetorte",
    "title": "Passionsfrucht-\nKäsetorte",
    "chapter": "kuchen",
    "category": "Kuchen",
    "description": "Vier helle und dunkle Böden mit fruchtiger Quarkcreme und Passionsfruchtsoße. Nach der vom Nutzer bereitgestellten Rezeptvorlage.",
    "image": "assets/passionsfrucht-kaesetorte.svg",
    "imageAlt": "Eigene Illustration einer geschichteten Käsetorte mit hellen und dunklen Böden, gelber Passionsfruchtsoße und Melissenblättern",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "16 Stücke · Springformen Ø 26 cm",
    "ingredientsNote": "Zucker insgesamt 425 g: 225 g für die Böden, 100 g für den Fruchtmix und 100 g für die Creme. Insgesamt 8 Eier: je 4 für Böden und Creme.",
    "ingredients": [
      {
        "group": "Heller & dunkler Boden",
        "amount": "400 g",
        "name": "Mehl"
      },
      {
        "group": "Heller & dunkler Boden",
        "amount": "1 Päckchen",
        "name": "Backpulver"
      },
      {
        "group": "Heller & dunkler Boden",
        "amount": "2 Päckchen",
        "name": "Vanillezucker"
      },
      {
        "group": "Heller & dunkler Boden",
        "amount": "1 Prise",
        "name": "Salz"
      },
      {
        "group": "Heller & dunkler Boden",
        "amount": "200 g",
        "name": "Butter"
      },
      {
        "group": "Heller & dunkler Boden",
        "amount": "225 g",
        "name": "Zucker"
      },
      {
        "group": "Heller & dunkler Boden",
        "amount": "4",
        "name": "Eier"
      },
      {
        "group": "Heller & dunkler Boden",
        "amount": "200 g",
        "name": "Crème fraîche"
      },
      {
        "group": "Heller & dunkler Boden",
        "amount": "3 EL",
        "name": "Kakaopulver"
      },
      {
        "group": "Heller & dunkler Boden",
        "amount": "3 EL",
        "name": "Milch"
      },
      {
        "group": "Passionsfrucht-Mix & Soße",
        "amount": "5",
        "name": "Passionsfrüchte (Maracuja)"
      },
      {
        "group": "Passionsfrucht-Mix & Soße",
        "amount": "400 ml",
        "name": "Passionsfruchtnektar"
      },
      {
        "group": "Passionsfrucht-Mix & Soße",
        "amount": "100 g",
        "name": "Zucker"
      },
      {
        "group": "Passionsfrucht-Mix & Soße",
        "amount": "1 EL",
        "name": "Stärke"
      },
      {
        "group": "Passionsfrucht-Mix & Soße",
        "amount": "Etwas",
        "name": "Kaltes Wasser zum Anrühren der Stärke"
      },
      {
        "group": "Creme",
        "amount": "8 Blatt",
        "name": "Gelatine"
      },
      {
        "group": "Creme",
        "amount": "4",
        "name": "Eier, getrennt"
      },
      {
        "group": "Creme",
        "amount": "100 g",
        "name": "Zucker"
      },
      {
        "group": "Creme",
        "amount": "500 g",
        "name": "Sahnequark"
      },
      {
        "group": "Creme",
        "amount": "250 g",
        "name": "Sahne"
      },
      {
        "group": "Dekoration",
        "amount": "Nach Bedarf",
        "name": "Melissenblätter"
      }
    ],
    "meta": [
      "Ca. 50 Min. Zubereitung",
      "Ca. 25 Min. Backzeit je Teighälfte",
      "Ca. 3 Std. Kühlzeit + Abkühlen",
      "160 °C E-Herd / 140 °C Umluft"
    ],
    "steps": [
      {
        "title": "Teig anrühren",
        "text": "Mehl, Backpulver, Vanillezucker und 1 Prise Salz mischen. Butter mit 225 g Zucker hellcremig rühren. 4 Eier einzeln unterrühren. Mehlmischung und Crème fraîche zugeben und 1 Minute unterrühren."
      },
      {
        "title": "Böden backen & teilen",
        "text": "Den Teig halbieren. Unter eine Hälfte Kakao und Milch rühren. Jede Teighälfte in eine mit Backpapier ausgelegte Springform mit 26 cm Durchmesser streichen. Nacheinander im heißen Ofen bei 160 °C E-Herd, 140 °C Umluft oder Gas Stufe 2 jeweils etwa 25 Minuten backen. Aus den Formen lösen, abkühlen lassen, jeweils waagerecht halbieren und die Ränder abschneiden."
      },
      {
        "title": "Fruchtmix & Soße kochen",
        "text": "Gelatine einweichen. Passionsfrüchte halbieren und das Fruchtfleisch auslöffeln. Mit Nektar und 100 g Zucker aufkochen. Eine Hälfte des Fruchtmixes für die Creme beiseitestellen. Die andere Hälfte erneut aufkochen. Stärke mit etwas kaltem Wasser anrühren und diese Hälfte damit binden. Die Soße abkühlen lassen."
      },
      {
        "title": "Creme zubereiten",
        "text": "Die übrigen 4 Eier trennen. Eigelbe mit 100 g Zucker schaumig rühren. Den beiseitegestellten, ungebundenen Fruchtmix zugeben. Unter Rühren erhitzen, bis die Masse leicht andickt; nicht kochen lassen. Gelatine ausdrücken und darin auflösen. Vom Herd nehmen und den Quark unterrühren."
      },
      {
        "title": "Eischnee & Sahne unterheben",
        "text": "Eiweiße und Sahne getrennt steif schlagen. Zuerst den Eischnee, danach die geschlagene Sahne unter die Quarkmasse heben."
      },
      {
        "title": "Torte schichten",
        "text": "Einen Tortenring um einen hellen Boden legen und ein Viertel der Creme daraufstreichen. Abwechselnd dunkle und helle Böden mit Cremeschichten auflegen. Mit einer Cremeschicht abschließen."
      },
      {
        "title": "Kühlen & verzieren",
        "text": "Die Torte etwa 3 Stunden kühlen. Die abgekühlte Passionsfruchtsoße darübergeben und mit Melissenblättern verzieren."
      }
    ],
    "tip": "Nährwerte laut Vorlage pro Stück: ca. 495 kcal · 27 g Fett · 52 g Kohlenhydrate · 11 g Eiweiß.",
    "source": {
      "label": "Vom Nutzer bereitgestellte Rezeptvorlage · Passionsfrucht-Käsetorte",
      "note": "Ohne genannten Verfasser oder externen Link. Nährwerte aus der Vorlage übernommen, nicht neu berechnet."
    }
  },
  {
    "id": "cake-pops",
    "title": "Cake Pops",
    "chapter": "kuchen",
    "category": "Kuchen",
    "description": "Grundmengen für kleine Kuchen am Stiel. Die Vorlage enthält keine Zubereitungs- oder Backanleitung.",
    "image": "assets/cake-pops.svg",
    "imageAlt": "Eigene Illustration: Cake Pops",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "Ca. 15 Stück",
    "ingredientsNote": "Unvollständige Rezeptnotiz: Backangaben fehlen.",
    "ingredients": [
      {
        "amount": "90 g",
        "name": "Mehl"
      },
      {
        "amount": "30 g",
        "name": "Zucker"
      },
      {
        "amount": "30 g",
        "name": "Butter"
      },
      {
        "amount": "1",
        "name": "Ei"
      },
      {
        "amount": "1 TL",
        "name": "Backpulver"
      },
      {
        "amount": "2 EL",
        "name": "Joghurt"
      }
    ],
    "meta": [],
    "steps": [
      {
        "title": "Zubereitungsangaben fehlen",
        "text": "Die PDF nennt nur diese Zutaten und eine Ausbeute von etwa 15 Cake Pops. Backgerät, Teigverarbeitung, Temperatur und Garzeit sind nicht angegeben. Vor dem Zubereiten müssen diese Angaben ergänzt werden; es wurde keine Backanleitung erfunden."
      }
    ],
    "tip": "Das Bild in der Vorlage zeigt dekorierte Cake Pops, nennt aber keine Mengen für Glasur, Streusel oder Stiele. Diese wurden nicht als Rezeptzutaten ergänzt.",
    "source": {
      "label": "filofex rezepte.pdf · Seite 4",
      "note": "Vom Nutzer bereitgestellte Sammlung. Nur das ausgewählte Rezept übernommen; Verfasser nicht genannt."
    }
  },
  {
    "id": "boerek-spinat-feta",
    "title": "Börek mit Spinat & Feta",
    "chapter": "herzhaft",
    "category": "Herzhaft",
    "description": "Geschichteter Yufka-Teig mit Blattspinat und Schafskäse, warm oder kalt serviert.",
    "image": "assets/boerek-spinat-feta.svg",
    "imageAlt": "Eigene Illustration: Börek mit Spinat & Feta",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "4 Portionen",
    "ingredientsNote": "Sesam steht nur in der Anleitung der Vorlage, ohne Mengenangabe.",
    "ingredients": [
      {
        "amount": "2",
        "name": "Zwiebeln"
      },
      {
        "amount": "2",
        "name": "Knoblauchzehen"
      },
      {
        "amount": "2 EL",
        "name": "Olivenöl"
      },
      {
        "amount": "450 g",
        "name": "TK-Blattspinat"
      },
      {
        "amount": "Nach Bedarf",
        "name": "Öl zum Einfetten"
      },
      {
        "amount": "4 EL",
        "name": "Milch"
      },
      {
        "amount": "70 g",
        "name": "Butter"
      },
      {
        "amount": "300 g",
        "name": "Schafskäse (Feta)"
      },
      {
        "amount": "Nach Geschmack",
        "name": "Salz, Pfeffer und frisch geriebene Muskatnuss"
      },
      {
        "amount": "1 Packung (ca. 400 g)",
        "name": "Yufka-Teig, 5 runde Blätter"
      },
      {
        "amount": "Zum Bestreuen",
        "name": "Sesam (Menge nicht genannt)"
      }
    ],
    "meta": [
      "200 °C / 180 °C Umluft",
      "Ca. 30 Min. Backzeit",
      "Form ca. 30 × 24 cm"
    ],
    "steps": [
      {
        "title": "Spinatfüllung dünsten",
        "text": "Zwiebeln und Knoblauch schälen. Zwiebeln grob würfeln, Knoblauch in Scheiben schneiden. In Olivenöl zugedeckt 5 Minuten dünsten. Den gefrorenen Spinat zugeben und bei kleiner Hitze zugedeckt weitere 10 Minuten dünsten. Die Flüssigkeit im offenen Topf verdampfen lassen und die Füllung abkühlen lassen."
      },
      {
        "title": "Form & Zutaten vorbereiten",
        "text": "Ofen auf 200 °C, alternativ 180 °C Umluft, vorheizen. Eine flache Auflaufform von etwa 30 × 24 cm einfetten. Milch mit Butter erhitzen. Feta zerbröckeln, Spinat mit Salz, Pfeffer und Muskat würzen. Spinat und Feta jeweils in vier Portionen teilen."
      },
      {
        "title": "Börek schichten",
        "text": "Das erste Yufkablatt mit etwas Butter-Milch-Mischung bestreichen und so in die Form legen, dass die Ränder überstehen. Die übrigen vier Blätter in große Stücke reißen. Abwechselnd drei bis vier Teigstücke, eine Portion Spinat und eine Portion Feta schichten; die Teigstücke dabei mit der Butter-Milch-Mischung bestreichen."
      },
      {
        "title": "Abschließen & backen",
        "text": "Mit Teig abschließen, die überstehenden Ränder nach innen klappen und mit der übrigen Butter-Milch-Mischung bestreichen oder beträufeln. Mit Sesam bestreuen. Etwa 30 Minuten goldbraun backen und heiß oder kalt servieren."
      }
    ],
    "tip": "Die ähnlich betitelte Seite „Pizzateig“ enthält in der PDF nochmals den Börektext; übernommen wurde ausschließlich die Börekseite.",
    "source": {
      "label": "filofex rezepte.pdf · Seite 6",
      "note": "Vom Nutzer bereitgestellte Sammlung. Nur das ausgewählte Rezept übernommen; Verfasser nicht genannt."
    }
  },
  {
    "id": "blechkuchen-filofex",
    "title": "Blechkuchen",
    "chapter": "kuchen",
    "category": "Kuchen",
    "description": "Ein einfacher Kuchen aus Butter, Mehl, Zucker und Eiern. Eine kurze Familiennotiz aus der PDF.",
    "image": "assets/blechkuchen-filofex.svg",
    "imageAlt": "Eigene Illustration: Blechkuchen",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "1 Rezeptmenge",
    "ingredientsNote": "Keine Blechgröße oder Stückzahl angegeben.",
    "ingredients": [
      {
        "amount": "250 g",
        "name": "Butter"
      },
      {
        "amount": "250 g",
        "name": "Mehl"
      },
      {
        "amount": "250 g",
        "name": "Zucker"
      },
      {
        "amount": "4",
        "name": "Eier"
      }
    ],
    "meta": [
      "190 °C · Heizart nicht angegeben",
      "30 Min. Backzeit",
      "Ohne Vorheizen"
    ],
    "steps": [
      {
        "title": "Teig vorbereiten – redaktionell ergänzt",
        "text": "Die Vorlage enthält keinen Rührschritt. Als praktische Ergänzung: Butter und Zucker cremig rühren, Eier einzeln einrühren und Mehl kurz untermischen. Den Teig auf einem vorbereiteten Blech verteilen. Eine Blechgröße nennt die Quelle nicht."
      },
      {
        "title": "Ohne Vorheizen backen",
        "text": "Laut Vorlage ohne Vorheizen etwa 30 Minuten bei 190 °C backen. Die Heizart ist nicht angegeben; Ober-/Unterhitze oder Umluft wurden daher nicht festgelegt."
      }
    ],
    "tip": "Rührfolge und Verteilen des Teigs sind als redaktionelle Ergänzung gekennzeichnet. Ein Backtriebmittel nennt die Vorlage nicht.",
    "source": {
      "label": "filofex rezepte.pdf · Seite 3",
      "note": "Vom Nutzer bereitgestellte Sammlung. Nur das ausgewählte Rezept übernommen; Verfasser nicht genannt."
    }
  },
  {
    "id": "tassenkuchen-zwei-varianten",
    "title": "Tassenkuchen · zwei Varianten",
    "chapter": "kuchen",
    "category": "Kuchen",
    "description": "Ein schneller Mikrowellenkuchen, wahlweise mit Nutella oder Schoko-Kokos-Creme und Mandeldrink.",
    "image": "assets/tassenkuchen-zwei-varianten.svg",
    "imageAlt": "Eigene Illustration: Tassenkuchen · zwei Varianten",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "Je Variante 1 Rezeptmenge",
    "ingredientsNote": "Die Zutatenlisten sind zwei getrennte Varianten.",
    "ingredients": [
      {
        "amount": "2 TL",
        "name": "Nutella",
        "group": "Nutella-Variante"
      },
      {
        "amount": "3 EL",
        "name": "Mehl",
        "group": "Nutella-Variante"
      },
      {
        "amount": "1 TL",
        "name": "Backpulver",
        "group": "Nutella-Variante"
      },
      {
        "amount": "3 EL",
        "name": "Milch",
        "group": "Nutella-Variante"
      },
      {
        "amount": "1 TL",
        "name": "Öl",
        "group": "Nutella-Variante"
      },
      {
        "amount": "2 TL",
        "name": "Veganz Schoko-Kokos-Creme",
        "group": "Schoko-Kokos-Variante"
      },
      {
        "amount": "2 EL",
        "name": "Kokosblütenzucker",
        "group": "Schoko-Kokos-Variante"
      },
      {
        "amount": "3 EL",
        "name": "Mehl",
        "group": "Schoko-Kokos-Variante"
      },
      {
        "amount": "1 TL",
        "name": "Backpulver",
        "group": "Schoko-Kokos-Variante"
      },
      {
        "amount": "3 EL",
        "name": "Mandeldrink",
        "group": "Schoko-Kokos-Variante"
      },
      {
        "amount": "1 TL",
        "name": "Öl",
        "group": "Schoko-Kokos-Variante"
      }
    ],
    "meta": [
      "2 Min. bei 800 Watt",
      "Mikrowelle"
    ],
    "steps": [
      {
        "title": "Eine Variante auswählen",
        "text": "Nur die Zutaten einer der beiden Varianten verwenden; die beiden Listen sind Alternativen, kein gemeinsamer Teig."
      },
      {
        "title": "In der Tasse verrühren – redaktionell ergänzt",
        "text": "Die gewählten Zutaten in einer mikrowellengeeigneten Tasse glatt verrühren. Dieser Rührschritt und der Hinweis auf ein geeignetes Gefäß wurden redaktionell ergänzt; die PDF nennt nur Zutaten und Mikrowellenangaben."
      },
      {
        "title": "In der Mikrowelle garen",
        "text": "Laut Vorlage 2 Minuten bei 800 Watt erhitzen. Vorsichtig herausnehmen: Die PDF weist ausdrücklich darauf hin, dass Steinguttassen sehr warm werden."
      }
    ],
    "tip": "Die Vorlage nennt keine Tassengröße. Der Rührschritt ist als Ergänzung gekennzeichnet; die Garangabe wurde unverändert übernommen.",
    "source": {
      "label": "filofex rezepte.pdf · Seite 5",
      "note": "Vom Nutzer bereitgestellte Sammlung. Nur das ausgewählte Rezept übernommen; Verfasser nicht genannt."
    }
  },
  {
    "id": "omas-apfelpfannkuchen",
    "title": "Omas Apfelpfannkuchen",
    "chapter": "suessspeisen",
    "category": "Süßspeisen",
    "description": "Luftige Apfelpfannkuchen mit untergehobenem Eischnee und Zimt-Zucker.",
    "image": "assets/omas-apfelpfannkuchen.svg",
    "imageAlt": "Eigene Illustration: Omas Apfelpfannkuchen",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "2 Portionen",
    "ingredientsNote": "Die Zutaten des eingebetteten Rezeptbilds wurden visuell geprüft.",
    "ingredients": [
      {
        "amount": "2",
        "name": "Eier, getrennt"
      },
      {
        "amount": "1 Prise",
        "name": "Salz"
      },
      {
        "amount": "1 Prise",
        "name": "Zucker"
      },
      {
        "amount": "125 g",
        "name": "Mehl"
      },
      {
        "amount": "½ TL",
        "name": "Backpulver"
      },
      {
        "amount": "125 ml",
        "name": "Milch"
      },
      {
        "amount": "125 ml",
        "name": "Mineralwasser"
      },
      {
        "amount": "1",
        "name": "Apfel"
      },
      {
        "amount": "2 TL",
        "name": "Zimt-Zucker"
      },
      {
        "amount": "Nach Bedarf",
        "name": "Öl zum Ausbacken"
      }
    ],
    "meta": [
      "Ca. 15 Min. Arbeitszeit"
    ],
    "steps": [
      {
        "title": "Apfel schneiden",
        "text": "Apfel schälen, das Kernhaus entfernen und das Fruchtfleisch in kleine Stücke oder dünne Scheiben schneiden."
      },
      {
        "title": "Teig verrühren",
        "text": "Eigelbe mit Salz, Zucker, Mehl, Backpulver, Milch und Mineralwasser mit einem Stabmixer verrühren. Dabei auf Spritzer achten. Eiweiß steif schlagen und unterheben, anschließend die Apfelstücke vorsichtig unterheben."
      },
      {
        "title": "Pfannkuchen ausbacken",
        "text": "Öl in einer Pfanne erhitzen und den Teig portionsweise zu Pfannkuchen backen, bis beide Seiten eine schöne Farbe haben."
      },
      {
        "title": "Direkt servieren",
        "text": "Mit Zimt-Zucker bestreuen und möglichst sofort servieren."
      }
    ],
    "tip": "In der Vorlage werden die Pfannkuchen auch als Beilage zu Linsensuppe oder Gemüseeintopf erwähnt.",
    "source": {
      "label": "filofex rezepte.pdf · Seite 8",
      "note": "Vom Nutzer bereitgestellte Sammlung. Nur das ausgewählte Rezept übernommen; Verfasser nicht genannt."
    }
  },
  {
    "id": "voegel-hefegebaeck",
    "title": "Vögel",
    "chapter": "suessspeisen",
    "category": "Süßspeisen",
    "description": "Hefeteiggebäck, in heißem Fett goldbraun ausgebacken und noch heiß in Zucker gewendet. Nach deiner handschriftlichen Vorlage.",
    "image": "assets/voegel-hefegebaeck.svg",
    "imageAlt": "Eigene schematische Illustration von goldbraunem, mit Zucker bestreutem Hefeteiggebäck",
    "imageCaption": "Eigene Illustration · die genaue Gebäckform ist nicht überliefert",
    "servings": "1 Rezeptmenge",
    "ingredientsNote": "Mehl und Zucker vom Nutzer bestätigt: 500 g Mehl und 100 g Zucker. Die Hefeart, mehrere weitere Mengen und die Ausbacktemperatur sind nicht angegeben.",
    "ingredients": [
      {
        "group": "Hefeteig",
        "amount": "500 g",
        "name": "Mehl"
      },
      {
        "group": "Hefeteig",
        "amount": "1 Packung",
        "name": "Hefe (Art und Packungsgröße nicht genannt)"
      },
      {
        "group": "Hefeteig",
        "amount": "Menge nicht angegeben",
        "name": "Salz"
      },
      {
        "group": "Hefeteig",
        "amount": "100 g",
        "name": "Zucker"
      },
      {
        "group": "Hefeteig",
        "amount": "2",
        "name": "Eier"
      },
      {
        "group": "Hefeteig",
        "amount": "Menge nicht angegeben",
        "name": "Arrak (Lesart des Wortes unsicher)"
      },
      {
        "group": "Hefeteig",
        "amount": "Menge nicht angegeben",
        "name": "Vanillinzucker"
      },
      {
        "group": "Hefeteig",
        "amount": "Etwas",
        "name": "Rama, zerlassen"
      },
      {
        "group": "Hefeteig",
        "amount": "Etwas",
        "name": "Lauwarme Milch"
      },
      {
        "group": "Zum Ausbacken & Wenden",
        "amount": "Nach Bedarf",
        "name": "Fett zum Ausbacken"
      },
      {
        "group": "Zum Ausbacken & Wenden",
        "amount": "Zum Wenden",
        "name": "Zucker (genaue Sorte nicht sicher lesbar)"
      }
    ],
    "meta": [
      "Gehen lassen bis zum doppelten Volumen",
      "In heißem Fett goldbraun ausbacken"
    ],
    "steps": [
      {
        "title": "Hefeteig herstellen",
        "text": "Aus den genannten Teigzutaten einen Hefeteig herstellen. Die Vorlage beschreibt keine genaue Rührfolge und nennt mehrere Mengen nicht. Die Mengen für Mehl und Zucker sind bestätigt; die Hefeart ist noch nicht angegeben."
      },
      {
        "title": "Aufgehen lassen",
        "text": "Den Hefeteig gehen lassen, bis er etwa das doppelte Volumen erreicht hat. Eine feste Gehzeit wird nicht genannt."
      },
      {
        "title": "Goldbraun ausbacken",
        "text": "Den Teig in heißem Fett wie Küchle goldbraun ausbacken. Wie die „Vögel“ geformt oder portioniert werden sowie Temperatur und Garzeit nennt die Vorlage nicht."
      },
      {
        "title": "In Zucker wenden",
        "text": "Das Gebäck noch heiß in Zucker wenden. Der Klammerzusatz hinter „Zucker“ ist auf dem Foto nicht eindeutig lesbar; eine besondere Zuckersorte wurde nicht festgelegt."
      }
    ],
    "tip": "Die Zutat nach den Eiern wurde als „Arrak“ gelesen, ist aber nicht eindeutig. Fehlende Mengen und Zeiten wurden nicht geschätzt.",
    "source": {
      "label": "Handschriftliche Rezeptseite · Vögel",
      "note": "Vom Nutzer bereitgestelltes Foto. Ohne genannten Verfasser oder externen Link; unsichere Lesarten sind im Rezept gekennzeichnet."
    }
  },
  {
    "id": "pizzateig-ohne-gehenlassen",
    "title": "Pizzateig\n(ohne Gehenlassen)",
    "chapter": "herzhaft",
    "category": "Herzhaft",
    "description": "Ein schneller Hefeteig für das Backblech, der ohne Gehzeit direkt belegt und gebacken wird.",
    "image": "assets/pizzateig.svg",
    "imageAlt": "Eigene Illustration einer rechteckigen belegten Pizza auf einem Backblech",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "6 Portionen",
    "ingredientsNote": "Die Zutaten gelten nur für den Teig. Belag nach Wahl; im Ausdruck sind keine Mengen dafür angegeben.",
    "ingredients": [
      {
        "amount": "500 g",
        "name": "Mehl"
      },
      {
        "amount": "1 Päckchen",
        "name": "Trockenhefe"
      },
      {
        "amount": "200 ml",
        "name": "Milch, lauwarm"
      },
      {
        "amount": "80 g",
        "name": "Butter, ersatzweise Margarine"
      },
      {
        "amount": "1",
        "name": "Ei"
      },
      {
        "amount": "½ TL",
        "name": "Zucker"
      },
      {
        "amount": "1 TL",
        "name": "Salz"
      }
    ],
    "meta": [
      "Ca. 15 Min. Arbeitszeit",
      "Keine Gehzeit",
      "Ca. 20 Min. Backzeit",
      "Höchste Ofenstufe laut Vorlage"
    ],
    "steps": [
      {
        "title": "Milch und Fett erwärmen",
        "text": "Butter oder Margarine in der warmen Milch schmelzen lassen. Die Vorlage erwärmt beides zusammen in einem Gefäß in der Mikrowelle."
      },
      {
        "title": "Teig verrühren",
        "text": "Mehl in eine Schüssel geben und eine Mulde bilden. Trockenhefe in die Mulde geben, Salz und Zucker am Rand verteilen. Ei und Milch-Fett-Mischung hinzufügen. Mit den Knethaken zu einem weichen, nicht mehr klebrigen Teig verrühren. Bei Bedarf etwas Mehl oder Milch ergänzen."
      },
      {
        "title": "Ausrollen und belegen",
        "text": "Alles gut durchkneten und ohne Gehzeit auf einem gefetteten Backblech ausrollen. Nach Wunsch belegen."
      },
      {
        "title": "Backen",
        "text": "Im Backofen ca. 20 Minuten auf höchster Stufe backen, laut Vorlage bis der Käse auf der Pizza goldbraun ist. Eine konkrete Temperatur und Heizart sind im Ausdruck nicht angegeben."
      }
    ],
    "tip": "Das Rezept enthält keine Gehzeit. Die Illustration zeigt einen möglichen Belag; dieser gehört nicht zur überlieferten Zutatenliste.",
    "source": {
      "label": "Chefkoch.de · Pizzateig (ohne Gehenlassen)",
      "note": "Aus dem vom Nutzer fotografierten Rezeptausdruck übertragen. Kein verifizierter Original-Link vorhanden."
    }
  },
  {
    "id": "gruene-sosse",
    "title": "Grüne Soße",
    "chapter": "herzhaft",
    "category": "Herzhaft",
    "description": "Grüne Soße aus Margarine, Mehl und Fleischbrühe mit einer Packung Kräutern für grüne Soße.",
    "image": "assets/gruene-sosse.svg",
    "imageAlt": "Eigene schematische Illustration einer Schale heller Soße und eines Löffels",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "1 Rezeptmenge",
    "ingredientsNote": "Die Kräuter wurden vom Nutzer als Ergänzung zur handschriftlichen Grundnotiz angegeben.",
    "ingredients": [
      {
        "amount": "30 g",
        "name": "Margarine"
      },
      {
        "amount": "35 g",
        "name": "Mehl"
      },
      {
        "amount": "500 ml",
        "name": "Fleischbrühe"
      },
      {
        "amount": "1 Packung",
        "name": "Kräuter für grüne Soße"
      }
    ],
    "meta": [
      "5 Min. Kochzeit laut Notiz"
    ],
    "steps": [
      {
        "title": "Soßenbasis anrühren · ergänzt",
        "text": "Redaktionelle Ergänzung zur knappen Notiz: Margarine in einem Topf schmelzen. Mehl einrühren, dann die Fleischbrühe nach und nach unter Rühren zugeben, sodass eine glatte Soße entsteht."
      },
      {
        "title": "Kochen lassen",
        "text": "Die Soße 5 Minuten kochen lassen. Dies ist die einzige Zubereitungsanweisung auf der handschriftlichen Vorlage."
      }
    ],
    "tip": "Die Kräuterangabe „1 Packung Kräuter für grüne Soße“ wurde vom Nutzer ergänzt. Packungsgewicht und Portionszahl sind nicht angegeben.",
    "source": {
      "label": "Handschriftliche Rezeptnotiz · Grüne Soße",
      "note": "Aus dem vom Nutzer bereitgestellten Foto übertragen. Rezeptname und 1 Packung Kräuter für grüne Soße vom Nutzer ergänzt; Anrührfolge ausdrücklich redaktionell ergänzt."
    }
  },
  {
    "id": "rumkugeln-einfachkochen",
    "title": "Rumkugeln",
    "chapter": "plaetzchen",
    "category": "Plätzchen",
    "description": "Schokoladige Kugeln mit Rum und Schokostreuseln – ohne Backen, nach Einfach Kochen.",
    "image": "assets/rumkugeln.svg",
    "imageAlt": "Eigene Illustration von schokoladenbraunen Rumkugeln mit Streuseln auf einem grünen Teller",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "1 Rezeptmenge",
    "ingredientsNote": "Die ausgelesene Quelle nennt keine verlässliche Stückzahl.",
    "ingredients": [
      {
        "amount": "100 g",
        "name": "Butter"
      },
      {
        "amount": "100 g",
        "name": "Puderzucker"
      },
      {
        "amount": "200 g",
        "name": "Zartbitterkuvertüre"
      },
      {
        "amount": "100 g",
        "name": "Vollmilchkuvertüre"
      },
      {
        "amount": "4 EL",
        "name": "Rum"
      },
      {
        "amount": "200 g",
        "name": "Schokostreusel (aus Milchschokolade)"
      }
    ],
    "meta": [
      "45 Min. Vorbereitung",
      "2 Std. Kühlen",
      "2 Std. 45 Min. Gesamtzeit",
      "Ohne Backen"
    ],
    "steps": [
      {
        "title": "Schokoladenmasse herstellen",
        "text": "Weiche Butter aufschlagen und gesiebten Puderzucker einrühren. Beide Kuvertüren klein hacken, im heißen Wasserbad schmelzen und mit der Buttermasse vermengen."
      },
      {
        "title": "Rum einrühren und kühlen",
        "text": "Rum unterrühren. Die Masse 1 Stunde im Kühlschrank fest werden lassen. Anschließend mit zwei Teelöffeln kleine Portionen abnehmen und auf einen Teller setzen."
      },
      {
        "title": "Kugeln formen",
        "text": "Die Portionen zu Kugeln rollen, in Schokostreuseln wenden und nochmals 1 Stunde kühlen."
      }
    ],
    "tip": "Die Butter weich verwenden. Die Rumkugeln enthalten ungebackenen Alkohol.",
    "source": {
      "label": "Einfach Kochen · Rumkugeln · Rezept von Franziska",
      "url": "https://www.einfachkochen.de/rezepte/rumkugeln-einfach-schnell-selber-machen"
    }
  },
  {
    "id": "elisenlebkuchen-backenmachtgluecklich",
    "title": "Elisenlebkuchen",
    "chapter": "plaetzchen",
    "category": "Plätzchen",
    "description": "Nussige Lebkuchen ohne Mehl im Teig, mit Honig und Zitrusschalen, nach Backen macht glücklich.",
    "image": "assets/elisenlebkuchen.svg",
    "imageAlt": "Eigene Illustration runder schokolierter Lebkuchen auf einem grünen Teller",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "Ca. 25 Stück (5 cm)",
    "ingredientsNote": "Alternativ ca. 15 Stück auf 7-cm-Oblaten. Nüsse und Mandeln zusammen: 270 g.",
    "ingredients": [
      {
        "group": "Teig",
        "amount": "80 g",
        "name": "Orangeat"
      },
      {
        "group": "Teig",
        "amount": "80 g",
        "name": "Zitronat"
      },
      {
        "group": "Teig",
        "amount": "3",
        "name": "Eier"
      },
      {
        "group": "Teig",
        "amount": "80 g",
        "name": "Brauner Zucker oder Kokoszucker"
      },
      {
        "group": "Teig",
        "amount": "2 EL",
        "name": "Honig, flüssig"
      },
      {
        "group": "Teig",
        "amount": "270 g",
        "name": "Haselnüsse und/oder Mandeln, gemahlen"
      },
      {
        "group": "Teig",
        "amount": "1 TL",
        "name": "Zimt"
      },
      {
        "group": "Teig",
        "amount": "½ TL",
        "name": "Lebkuchengewürz"
      },
      {
        "group": "Teig",
        "amount": "¼ TL",
        "name": "Abgeriebene Zitronenschale"
      },
      {
        "group": "Unterlage",
        "amount": "Ca. 25",
        "name": "Oblaten (50 mm)"
      },
      {
        "group": "Überzug nach Belieben",
        "amount": "Ca. 200 g",
        "name": "Kuvertüre"
      }
    ],
    "meta": [
      "20 Min. Vorbereitung",
      "170 °C Ober-/Unterhitze",
      "Ca. 18–20 Min. Backzeit"
    ],
    "steps": [
      {
        "title": "Vorbereiten",
        "text": "Orangeat und Zitronat möglichst fein zerkleinern. Den Ofen auf 170 °C Ober-/Unterhitze vorheizen."
      },
      {
        "title": "Masse verrühren",
        "text": "Eier und Zucker schaumig schlagen. Honig, gemahlene Nüsse beziehungsweise Mandeln, Gewürze und Zitronenschale kurz einarbeiten, dann die gehackten Früchte unterheben. Nur bei sehr nasser Masse einen weiteren Esslöffel gemahlene Nüsse oder Mandeln zugeben."
      },
      {
        "title": "Formen und backen",
        "text": "Die Masse kuppelförmig auf die Oblaten verteilen: etwa 25 mit 5 cm oder 15 mit 7 cm Durchmesser. Dafür eine Lebkuchenglocke oder kleine Winkelpalette verwenden. Je nach Größe etwa 18–20 Minuten backen."
      },
      {
        "title": "Überziehen",
        "text": "Abkühlen lassen. Kuvertüre schmelzen und die Lebkuchen nach Wunsch damit bestreichen. Nach dem Festwerden in einer Blechdose aufbewahren."
      }
    ],
    "tip": "Die Masse muss laut Quelle nicht ruhen. Als Alternative zum Schokoladenüberzug wird Zuckerguss genannt, jedoch ohne Mengenangaben.",
    "source": {
      "label": "Backen macht glücklich · Kathrin Runge · Elisenlebkuchen",
      "url": "https://www.backenmachtgluecklich.de/rezepte/elisenlebkuchen.html"
    }
  },
  {
    "chapter": "plaetzchen",
    "category": "Plätzchen",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "1 Rezeptmenge",
    "id": "hafermakronen-familienrezept",
    "title": "Hafermakronen",
    "description": "Hafergebäck mit vier Zutaten aus der handschriftlichen Rezeptseite.",
    "image": "assets/hafermakronen.svg",
    "imageAlt": "Eigene Illustration goldbrauner Hafermakronen mit sichtbaren Haferflocken auf einem grünen Teller",
    "ingredientsNote": "Mengen aus der Vorlage; Stückzahl und Haferflockensorte sind nicht angegeben.",
    "ingredients": [
      {
        "amount": "250 g",
        "name": "Haferflocken"
      },
      {
        "amount": "125 g",
        "name": "Zucker"
      },
      {
        "amount": "125 g",
        "name": "Butter"
      },
      {
        "amount": "1",
        "name": "Ei"
      }
    ],
    "meta": [
      "180 °C laut Vorlage",
      "20 Min. Backzeit laut Vorlage",
      "Heizart nicht angegeben"
    ],
    "steps": [
      {
        "title": "Masse vorbereiten · ergänzt",
        "text": "Redaktionelle Ergänzung, da die Vorlage keine Rührfolge nennt: Weiche Butter mit Zucker verrühren, das Ei einarbeiten und die Haferflocken untermischen."
      },
      {
        "title": "Portionieren · ergänzt",
        "text": "Redaktionelle Ergänzung: Mit zwei Teelöffeln kleine Häufchen mit Abstand auf ein mit Backpapier belegtes Blech setzen und etwas flach drücken."
      },
      {
        "title": "Backen",
        "text": "Laut handschriftlicher Vorlage 20 Minuten bei 180 °C backen. Die Heizart ist nicht genannt. Ergänzter Praxishinweis: Die Bräunung gegen Ende beobachten und das Gebäck auf dem Blech zunächst fest werden lassen, dann auskühlen lassen."
      }
    ],
    "tip": "Die Vorlage enthält Zutaten sowie Temperatur und Backzeit. Rührfolge und Formgebung sind als praktische Ergänzungen gekennzeichnet; sie sind nicht handschriftlich überliefert.",
    "source": {
      "label": "Handschriftliche Rezeptseite · Hafermakronen",
      "note": "Aus dem vom Nutzer bereitgestellten Foto übertragen."
    }
  },
  {
    "chapter": "plaetzchen",
    "category": "Plätzchen",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "1 Rezeptmenge",
    "id": "teeplaetzchen-familienrezept",
    "title": "Teeplätzchen",
    "description": "Mit Johannisbeergelee gefüllte und in Zucker gewendete Butterplätzchen nach der Familiennotiz. Backtemperatur und Backdauer sind recherchierte Richtwerte.",
    "image": "assets/teeplaetzchen.svg",
    "imageAlt": "Eigene Illustration heller runder Teeplätzchen neben einer Tasse auf einem grünen Teller",
    "ingredientsNote": "Die fünf Teigzutaten stammen aus dem Foto. Johannisbeergelee und Zucker zum Wenden wurden vom Nutzer ergänzt; Mengen nach Bedarf. Eine Stückzahl ist nicht angegeben.",
    "ingredients": [
      {
        "amount": "500 g",
        "name": "Mehl"
      },
      {
        "amount": "250 g",
        "name": "Butter"
      },
      {
        "amount": "150 g",
        "name": "Zucker"
      },
      {
        "amount": "1",
        "name": "Eigelb"
      },
      {
        "amount": "1",
        "name": "Ei"
      },
      {
        "amount": "Nach Bedarf",
        "name": "Johannisbeergelee"
      },
      {
        "amount": "Zum Wenden",
        "name": "Zucker"
      }
    ],
    "meta": [
      "180 °C Ober-/Unterhitze · recherchierter Richtwert",
      "Ca. 10 Min. Backzeit · recherchierter Richtwert",
      "Ca. 30 Min. Kühlen · ergänzt"
    ],
    "steps": [
      {
        "title": "Teig herstellen · ergänzt",
        "text": "Redaktionelle Ergänzung zur Zutatenliste: Mehl, Butter in Stücken, Zucker, Eigelb und Ei kurz zu einem glatten Mürbeteig verkneten. Abgedeckt etwa 30 Minuten kühlen; diese Ruhezeit orientiert sich am Vergleichsrezept von REWE."
      },
      {
        "title": "Ausrollen und formen · ergänzt",
        "text": "Den Ofen auf 180 °C Ober-/Unterhitze vorheizen. Als ergänzte Formgebung den Teig zwischen zwei Lagen Backpapier etwa 5 mm dünn ausrollen, Plätzchen ausstechen und mit Abstand auf ein mit Backpapier belegtes Blech setzen."
      },
      {
        "title": "Backen · recherchierter Richtwert",
        "text": "Etwa 10 Minuten bei 180 °C Ober-/Unterhitze backen. Diese Angaben stammen aus vergleichbaren Teeplätzchen von REWE, nicht aus der Handschrift. Bei dünneren oder kleineren Plätzchen früher prüfen; die Ränder sollen leicht goldgelb werden. Backdauer an Dicke und Ofen anpassen."
      },
      {
        "title": "Noch heiß füllen und in Zucker wenden",
        "text": "Direkt nach dem Backen die noch heißen Plätzchen mit Johannisbeergelee füllen und anschließend in Zucker wenden. Diese Ergänzung stammt vom Nutzer."
      },
      {
        "title": "Auskühlen lassen",
        "text": "Die gefüllten, in Zucker gewendeten Plätzchen anschließend vollständig auskühlen lassen."
      }
    ],
    "tip": "Teigzutaten und Titel stammen aus dem Foto; heißes Füllen mit Johannisbeergelee und Wenden in Zucker wurden vom Nutzer ergänzt. Kneten, Formen und Kühlzeit sind redaktionell ergänzt. Die Backangaben nach REWE sind Vergleichswerte für etwa 5 mm dicke Plätzchen, keine erprobten Angaben für die Familiennotiz.",
    "source": {
      "label": "Handschriftliche Familiennotiz · Backrichtwert: REWE, Teeplätzchen",
      "url": "https://www.rewe.de/rezepte/teeplaetzchen/"
    }
  },
  {
    "id": "omas-heisse-schokolade",
    "title": "Omas heiße Schokolade",
    "chapter": "getraenke",
    "category": "Getränke",
    "description": "Cremige heiße Schokolade mit Zartbitterschokolade, Milch und einer Sahnehaube. Nach Einfach Backen, mit deinem gewünschten Rezeptnamen.",
    "image": "assets/omas-heisse-schokolade.svg",
    "imageAlt": "Eigene Illustration einer Tasse heißer Schokolade mit Sahnehaube und Kakaopulver",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "4 Gläser (à 250 ml)",
    "ingredientsNote": "Zucker nach Belieben; Sahne und zusätzlicher Backkakao dienen der Dekoration.",
    "ingredients": [
      {
        "group": "Heiße Schokolade",
        "amount": "200 g",
        "name": "Zartbitterschokolade"
      },
      {
        "group": "Heiße Schokolade",
        "amount": "750 ml",
        "name": "Milch"
      },
      {
        "group": "Heiße Schokolade",
        "amount": "2 TL",
        "name": "Backkakao"
      },
      {
        "group": "Heiße Schokolade",
        "amount": "1 Prise",
        "name": "Salz"
      },
      {
        "group": "Heiße Schokolade",
        "amount": "1–2 EL",
        "name": "Zucker"
      },
      {
        "group": "Dekoration",
        "amount": "200 g",
        "name": "Sahne"
      },
      {
        "group": "Dekoration",
        "amount": "Etwas",
        "name": "Backkakao"
      }
    ],
    "meta": [
      "10 Min. Zubereitung",
      "4 Gläser"
    ],
    "steps": [
      {
        "title": "Schokolade schmelzen",
        "text": "Zartbitterschokolade grob zerkleinern. Die Milch in einem Topf aufkochen, die Schokolade hinzufügen und die Hitze reduzieren. Unter Rühren vollständig schmelzen lassen."
      },
      {
        "title": "Abschmecken",
        "text": "Backkakao und Salz einrühren. Nach Belieben mit 1–2 EL Zucker süßen und die heiße Schokolade auf vier Gläser mit je 250 ml Fassungsvermögen verteilen."
      },
      {
        "title": "Mit Sahne servieren",
        "text": "Sahne steif schlagen und mit einem Löffel oder Spritzbeutel auf die heiße Schokolade geben. Etwas Backkakao darübersieben und sofort servieren."
      }
    ],
    "tip": "Der Name „Omas heiße Schokolade“ wurde auf deinen Wunsch gewählt. Die Zutaten und die Zubereitung basieren auf dem verlinkten Rezept von Einfach Backen.",
    "source": {
      "label": "Einfach Backen · Anna-Lena Zwar · Heiße Schokolade",
      "url": "https://www.einfachbacken.de/rezepte/heisse-schokolade-leckeres-10-minuten-rezept"
    }
  },
  {
    "id": "weisser-gloegg-billa",
    "title": "Weißer Glögg",
    "chapter": "getraenke",
    "category": "Getränke",
    "description": "Würziger weißer Glühwein mit Rumrosinen, Mandeln und Orange nach BILLA frisch gekocht.",
    "image": "assets/weisser-gloegg.svg",
    "imageAlt": "Eigene Illustration von zwei Tassen hellem Glögg mit Orangenscheiben und Zimt",
    "imageCaption": "Eigene Illustration · kein Originalfoto",
    "servings": "4 Portionen",
    "ingredientsNote": "Für eine alkoholfreie Variante nennt die Quelle alkoholfreien dunklen Rum und alkoholfreien Weißwein als Ersatz.",
    "ingredients": [
      {
        "amount": "2 EL",
        "name": "Rosinen"
      },
      {
        "amount": "100 ml",
        "name": "Dunkler Rum"
      },
      {
        "amount": "2 EL",
        "name": "Mandeln"
      },
      {
        "amount": "600 ml",
        "name": "Weißwein (Pinot Grigio)"
      },
      {
        "amount": "1 EL",
        "name": "Blütenhonig"
      },
      {
        "amount": "1",
        "name": "Zimtstange"
      },
      {
        "amount": "2 Scheiben",
        "name": "Ingwer"
      },
      {
        "amount": "2",
        "name": "Sternanis"
      },
      {
        "amount": "2 Scheiben",
        "name": "Bio-Orange"
      }
    ],
    "meta": [
      "20 Min. Zubereitung",
      "Zusätzlich über Nacht einlegen"
    ],
    "steps": [
      {
        "title": "Rosinen am Vorabend einlegen",
        "text": "Die Rosinen mit Rum übergießen und zugedeckt über Nacht durchziehen lassen."
      },
      {
        "title": "Mandeln vorbereiten",
        "text": "Mandeln mit kochendem Wasser bedecken und 3–4 Minuten stehen lassen. Kalt abspülen, die Haut abreiben und die geschälten Mandeln grob zerkleinern."
      },
      {
        "title": "Rum auffangen",
        "text": "Die eingelegten Rosinen abgießen und den Rum für das Getränk aufbewahren."
      },
      {
        "title": "Glögg erhitzen",
        "text": "Weißwein, Honig, Zimtstange, Ingwer und Sternanis zugedeckt bis knapp unter den Siedepunkt erhitzen. Eine Orangenscheibe und den aufgefangenen Rum zugeben, 3 Minuten ziehen lassen und durch ein Sieb in eine Kanne gießen."
      },
      {
        "title": "Servieren",
        "text": "Rosinen und Mandeln auf vier Tassen verteilen. Die zweite Orangenscheibe vierteln und je ein Stück dazugeben. Mit dem heißen Glögg auffüllen."
      }
    ],
    "tip": "Die auf der Originalseite genannten 20 Minuten schließen das Einlegen über Nacht nicht ein. Wein und Rum lassen sich laut Quelle durch alkoholfreie Varianten ersetzen.",
    "source": {
      "label": "BILLA frisch gekocht · Weißer Glögg",
      "url": "https://www.billa.at/frischgekocht/rezept/weisser-gloegg-BI-31816"
    }
  }
];
