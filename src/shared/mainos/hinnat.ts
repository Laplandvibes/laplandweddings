// Verkoston yhteinen mainos. Kopio: muokkaa alkuperäistä, ei tätä tiedostoa.
// Tämän tiedoston kirjoittaa paivita-hinnat.mjs. Älä muokkaa käsin.
export const HINNAT: Record<string, { luettu: string | null; lahde?: 'sivu'; tuotteet: Record<string, number | null> }> = {
  "scandinavianoutdoor": {
    "luettu": "2027-01-02",
    "tuotteet": {
      "hossa_n": 119.9,
      "hossa_m": 119.9,
      "merinofrotee": 8.9,
      "7332540711997": 44.9
    }
  },
  "nordicnest": {
    "luettu": "2027-01-02",
    "lahde": "sivu",
    "tuotteet": {
      "510684-01": 182,
      "46929-01": 79,
      "666234-01": 66.75
    }
  },
  "halti": {
    "luettu": "2027-01-02",
    "tuotteet": {
      "shopify_ZZ_6767508488239_47034238533957": 60,
      "shopify_ZZ_14994257543493_54420492943685": 50,
      "shopify_ZZ_15264904806725_55532774359365": 180,
      "shopify_ZZ_15370041229637_55983095349573": 130,
      "shopify_ZZ_8834110193989_47675612594501": 160
    }
  }
};
