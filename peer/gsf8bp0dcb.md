# Vertaiskäytettävyystesti: gsf8bp0dcb

Testattu: 20.12, läppäri + DevTools (375 px), Chrome

## 1. Ensivilkaisu

Antikvariaatti Vanha Sivu Ähtärissä, ilmeisesti käytettyjen tai vanhojen kirjojen kauppa. Etusivun tekstit ovat kuitenkin pelkkää Lorem ipsum -täytetekstiä, joten jää epäselväksi, myydäänkö vai lainataanko kirjoja ja onko valikoimassa vain varsinaista antiikkia vai myös tavallisia käytettyjä kirjoja.

## Tehtävät

2 Käytännöt: ei tehty, 1:40. Sivustolla on paljon täytetekstiä. Menin ensin "Tietoa meistä" -sivulle etsimään yhteystietoja, mutta ne onkin sijoitettu "Toivelomake"-sivulle – ja sielläkin tietojen lataus epäonnistui virheilmoitukseen.

3 Valitse: ei tehty, 0:45. Kirjaluettelon lataaminen epäonnistui ja sivu näytti virheilmoituksen, joten kirjan valitseminen tai hinnan tarkistaminen ei onnistunut.

4 Kysy: tehty, 1:10. Toivelomake toimii ja käsittelee virheet lähetyksen jälkeen, mutta pakollisia kenttiä ei ole merkitty etukäteen.

5 Puhelimella: tehty, 0:30. Sivuston perusasettelu ja valikko toimivat kapealla näytöllä hajoamatta.

## Löydökset (vakavin ensin)

### 1. Kirjaluettelo ja yhteystiedot eivät lataudu lainkaan (vakavuus 4, heuristiikka 1)

Sekä kirjaluettelon että yhteystietojen lataaminen epäonnistuu virheilmoitukseen, eikä kävijä pysty selaamaan kirjoja tai katsomaan liikkeen aukioloaikoja ja yhteystietoja.

"En pysty näkemään kirjoja enkä edes sitä, milloin kauppa on auki."

Ehdotus: Korjataan API-tietojen haku ja varmistetaan, että ainakin liikkeen perusyhteystiedot näkyvät sivuilla, vaikka rajapinta ei vastaisi.

### 2. Etusivulla ja sivuilla on runsaasti täytetekstiä (vakavuus 3, heuristiikka 8)

Etusivun pääkuvauksessa ja kaikissa kolmessa esittelylaatikossa on pelkkää Lorem ipsum -tekstiä. Uusi kävijä ei saa selville, myydäänkö kirjoja vai vuokrataanko niitä, eikä millaisesta kirjavalikoimasta on kyse.

"Onko tämä kirjakauppa vai kirjasto, ja myydäänkö täällä tavallisia käytettyjä kirjoja?"

Ehdotus: Korvataan kaikki täytetekstit aidoilla kuvauksilla antikvariaatin toiminnasta ja valikoimasta.

### 3. Yhteystiedot on piilotettu Toivelomake-sivulle (vakavuus 2, heuristiikka 4)

Kävijä olettaa löytävänsä osoitteen ja aukioloajat "Tietoa meistä" -sivulta tai alatunnisteesta, mutta ne on sijoitettu "Toivelomake"-sivulle.

"Miksi yhteystiedot pitäisi etsiä toivelomakkeen yhteydestä?"

Ehdotus: Siirretään osoite, puhelinnumero ja aukioloajat "Tietoa meistä" -sivulle sekä sivuston alatunnisteeseen.

### 4. Lomakkeen pakollisia kenttiä ei ole merkitty etukäteen (vakavuus 2, heuristiikka 5)

Toivelomakkeessa ei näy ennen lähettämistä, mitkä kentät ovat pakollisia. "Mitkä kentät tähän on pakko täyttää?"
Ehdotus: Merkitään pakolliset kentät etukäteen esimerkiksi tähdellä (\*) tai tekstillä "(pakollinen)".

## Mikä toimi

- Sivuston logo ja otsikko kertovat heti, että kyseessä on antikvariaatti Ähtärissä.
- Toivelomake on olemassa ja antaa palautteen virheellisestä syötteestä lähetyksen jälkeen.
- Sivuston asettelu toimii kapealla mobiilinäytöllä (375 px) ilman elementtien päällekkäisyyttä.
