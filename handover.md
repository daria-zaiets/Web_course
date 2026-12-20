# Luovutusraportti – Kone-Kallio Oy

Hei Markku,

Kone-Kallio Oy:n verkkosivusto on nyt valmis ja julkaistu. Sivusto toimii sujuvasti tietokoneella ja mobiililaitteilla, ja kalustoluettelo sekä asiakasarvostelut haetaan suoraan rajapinnasta. Myös pyytämäsi lisätoiminnot – kaluston lajittelu hinnan ja painon mukaan sekä asiakasarvostelujen esittäminen etusivulla – on toteutettu.

---

## 1. Mitä tehtiin ja muutokset alkuperäisestä suunnitelmasta

Sivusto sisältää etusivun asiakasarvosteluineen, yritysesittelyn ja yhteystiedot, ajantasaisen kalustoluettelon sekä tarjouspyyntölomakkeen.

- **Kaluston lajittelu (asiakkaan jatkokirje):** Listaukseen lisättiin lajittelutoiminto, jolla kävijät voivat järjestää koneet hinnan tai painon mukaan (oletuksena luettelo näytetään ilman lajittelua).

- **Asiakasarvostelut etusivulle (live-tehtävä):** Etusivulle (`#reviews`) toteutettiin rajapinnasta latautuvat asiakasarvostelut tähtiluokituksineen. Kävijä voi suodattaa näkyviin vain 4–5 tähden arvostelut, ja valinta tallentuu selaimeen. Nimettömät kirjoittajat näytetään muodossa "Anonyymi", ja jos arvostelupalvelu ei vastaa, muu etusivu toimii normaalisti.

- **Toimintavarmuus ilman JavaScriptiä ja SEO:** Alkuperäisestä suunnitelmasta poiketen listaukseen ja lomakkeelle lisättiin hyödylliset varasisällöt, jotta yhteystiedot näkyvät myös ilman JavaScriptiä. Lisäksi sivustolle tehtiin oma 404-virhesivu, hakukoneoptimointi ja kuvien kevennys.

---

## 2. Käyttäjätestaus ja sen perusteella tehdyt korjaukset

Sivuston E4-version pohjalta suoritettiin käytettävyys- ja saavutettavuusarviointi tavallisen asiakkaan tehtäväpolkujen (yhteystietojen etsintä, koneen valinta, lomakkeen lähetys ja mobiilikäyttö) avulla. Havaintojen perusteella tehtiin seuraavat parannukset:

### Korjatut löydökset

- **Lomakkeen käsittely ja tietojen latauksen synkronointi:** Lomakekenttiä ei näytetä sivun alkuperäisessä renderöinnissä lainkaan ennen kuin tarvittavat tiedot on ladattu palvelimelta ja selaimen muistista (localStorage), jotta käyttäjä ei pääse syöttämään tietoja keskeneräiseen lomakkeeseen. Lisäksi koko lomake lukitaan (disabled) sillä hetkellä, kun lomakkeen tietoja lähetetään palvelimelle, mikä estää vahingossa tehtävät tuplalähetykset. Kentät ryhmiteltiin myös selkeästi `<fieldset>`-elementillä.

- **Asiakasarvostelujen esitystavan parantaminen:** Selkeytettiin etusivun arvostelujen tulostusta ja ulkoasua, jotta tähdet, arvostelutekstit ja kirjoittajan nimi erottuvat paremmin ja suodatus toimii sujuvasti.

- **Lataus- ja virhetilojen selkeämpi käsittely:** Parannettiin sovelluksen tilanhallintaa (latausilmoitukset ja virheviestit), jotta kävijä saa aina selkeän palautteen siitä, kun tietoja haetaan rajapinnasta tai jos palvelu ei tilapäisesti vastaa.

### Toteuttamatta jätetyt ehdotukset

- **Yksinkertaistetun kalustolistan (pelkkä kuva ja nimi) lisääminen etusivulle:** Jätettiin toteuttamatta, koska etusivu haluttiin pitää selkeänä ja rauhallisena yleiskuvana yrityksestä ilman turhaa ylikuormitusta. Kävijä näkee koko kaluston ja kaikki tiedot helposti omalla kalustosivullaan.

---

## 3. Tunnetut ongelmat ja jatkotoimet

### Tunnetut rajoitukset

- **Lomakkeen taustapalvelu:** Tarjouspyyntölomake tarkistaa syötteet ja antaa selkeän palautteen selaimessa, mutta viestit eivät vielä lähde oikeaan sähköpostiin ilman erillistä taustapalvelinta.

- **Puuttuvat tiedot rajapinnassa:** Jos joltakin koneelta puuttuu rajapinnassa hinta tai paino (`null`), tieto näytetään käyttäjälle selkeänä tekstinä ja kohde sijoitetaan lajittelussa listan loppuun.

### Suositellut jatkotoimet

1. **Taustapalvelimen liittäminen lomakkeeseen**, jotta tarjouspyynnöt ohjautuvat suoraan myynnin sähköpostiin.

2. **Sivuston monikielisyys (suomi / englanti)**, jotta myös kansainväliset asiakkaat ja urakoitsijat voivat selata kalustoa ja lähettää tarjouspyyntöjä omalla kielellään.

3. **Konekohtaiset tekniset tietosivut ja PDF-käyttöohjeet** kalustoluettelon yhteyteen.
