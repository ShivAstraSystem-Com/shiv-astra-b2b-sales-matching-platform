
export const FONT_OPTIONS = {
    intro: [
        "Komoda", "Stoked", "Classy Marisa", "Azonix", "Arkhip", "Prime", "MADE Gentle",
        "Nordic", "Maddac", "Croc", "Aqua", "Manifesto", "Elppa", "Koliko", "Le French",
        "Munich", "Northwest", "Modeka", "5th Avenue", "Quakiez", "Modern Outdoor",
        "Hyperbola", "Boxing", "Sonder", "Lombok", "Distrito", "Ailerons", "Sequel",
        "Cornerstone", "One Day", "Nostalgia", "Elixia", "Salmon", "Summer Loving",
        "Silverfake", "Viennakinsta", "Aeonik", "Canicule Display", "Migra", "Clash Display",
        "Instrument Serif", "SF Pro Rounded", "Champ", "Neue Montreal Mono", "Rader",
        "Monument", "Clash Grotesk", "Mori", "Supply", "Agrandir", "Garamond", "Didot",
        "Bodoni", "Proxima Nova", "Ramaraja", "Gotham", "Boke", "Bucksaw Grotesque",
        "CoFo Sans", "Lovechild", "Caudex", "Rapor", "Federo", "Krona One", "Montserrat",
        "Yellowtail", "Lemon Tuesday", "Norwester", "Hitchcut", "Chango", "High Cruiser",
        "HK Modular", "Mokoto", "Shrikhand", "Megrim", "Glacial Indifference", "Text Me One",
        "Inndam Extended", "Bicubik", "Racing Sans One", "Fredoka One", "Batangas",
        "Vast Shadow", "Selima", "Abril Fatface", "Sifonn", "Freckle Face", "Plums",
        "Limelight", "Magnolia Script", "Alta Light", "Bristol", "Antonio"
    ],
    headline: [
        "Canter", "Lucky", "Zafir", "Coves", "Corn", "Disclaimer", "Higher", "Jollin",
        "Phenomena", "Calibre", "Sundays", "DM Serif Display", "Geist", "Manrope",
        "Baskerville", "Playfair Display", "Pacifico", "Century Schoolbook", "Helvetica",
        "Teko", "Oswald", "Bodoni FLF"
    ],
    body: [
        "Glober", "Orkney", "Ethna", "Noelle", "Kollektif", "Thinoo", "Satoshi",
        "Editorial New", "Bricolage Grotesque", "Geist", "Manrope", "Calibri", "Lato",
        "Roboto", "Verdana", "Frutiger", "Georgia", "Montserrat", "Open Sans",
        "Abhaya Libre", "Lustria", "Merriweather", "Raleway", "Josefin Sans",
        "League Spartan"
    ],
    franchise: [
        "Montserrat", "Yellowtail", "Oswald", "Lemon Tuesday", "Norwester", "Abhaya Libre",
        "Bodoni FLF", "Hitchcut", "Chango", "High Cruiser", "HK Modular", "Josefin Sans",
        "League Spartan", "Mokoto", "Shrikhand", "Megrim", "Glacial Indifference",
        "Text Me One", "Inndam Extended", "Bicubik", "Racing Sans One", "Playfair Display",
        "Fredoka One", "Lustria", "Pacifico", "Batangas", "Vast Shadow", "Merriweather",
        "Selima", "Abril Fatface", "Sifonn", "Freckle Face", "Plums", "Limelight",
        "Magnolia Script", "Alta Light", "Bristol", "Raleway", "Kollektif", "Antonio"
    ],
    classic: [
        "Futura", "Gill Sans", "Bodoni", "Gotham"
    ]
}

// Flatten for single dropdown usage
export const ALL_FONTS = Array.from(new Set([
    ...FONT_OPTIONS.intro,
    ...FONT_OPTIONS.headline,
    ...FONT_OPTIONS.body,
    ...FONT_OPTIONS.franchise,
    ...FONT_OPTIONS.classic
])).sort();

export function getGoogleFontLink(fontName: string) {
    if (!fontName || fontName === 'Inter') return null;
    // Basic Google Fonts URL construction. 
    // Assumes font name is valid and available on Google Fonts with standard weights.
    return `https://fonts.googleapis.com/css2?family=${fontName.replace(/ /g, '+')}:wght@300;400;500;600;700&display=swap`;
}
