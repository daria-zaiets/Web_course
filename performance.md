# Suorituskyky - Etusivu (index.html)

| Mittari          | Ennen   | Jälkeen |
| :--------------- | :------ | :------ |
| Siirretty        | 13,9 Mt | 492 kt  |
| Pyynnöt          | 11      | 11      |
| Lighthouse perf. | 72      | 83      |
| LCP              | 32,9 s  | 4,4 s   |

Mittaukset tehtiin samassa tilassa: Chrome incognito-ikkuna, välimuisti pois päältä, Slow 4G -kuristus ja mobiili-Lighthouse.

## Mitä muutin

- Pienensin kuvien resoluutiota ja muunsin kaikki valokuvat sekä logon WebP-muotoon (Squoosh).
- Lisäsin kaikkiin `<img>`-elementteihin todelliset `width`- ja `height`-attribuutit asettelun hyppimisen (CLS) estämiseksi.
- Lisäsin alempana sivulla oleviin kuviin `loading="lazy"`-attribuutin ja pääkuvaan `fetchpriority="high"`.

## Mikä auttoi eniten

Suurimman eron teki kuvien muuntaminen WebP-muotoon ja niiden koon pienentäminen. Alkuperäiset kuvat olivat useiden megatavujen kokoisia (esim. pelkkä betonimyllyn kuva oli yli 7 Mt), mikä hidasti sivun latautumista merkittävästi. Koko sivun siirretty tietomäärä putosi 13,9 megatavusta alle puoleen megatavuun (492 kt) ja LCP-aika lyheni lähes kahdeksankertaiseksi.

## Mitä kokeilin, mikä ei auttanut

Kokeilin myös `preconnect`-vihjettä API-palvelimelle, mutta etusivulla haetaan vain asiakkaan tiedot alatunnisteeseen, joten sen vaikutus etusivun suorituskykyyn ja LCP-aikaan oli hyvin pieni.
