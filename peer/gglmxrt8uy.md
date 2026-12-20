# Vertaiskäytettävyystesti: gglmxrt8uy

Testattu: 20.12, läppäri + DevTools (375 px), Chrome

## 1. Ensivilkaisu

Lapuan Lepakot ry on lapualainen salibandyseura, joka kutsuu uusia harrastajia mukaan toimintaan ja tarjoaa ilmaisia kokeilukertoja. Etusivulta käy heti selvästi ilmi, mitä seura tekee ja kenelle se on tarkoitettu.

## Tehtävät

2 Käytännöt: vaikeuksin, 2:10. Navigointi oli hieman hämmentävä, koska aktiivinen sivu ei erotu valikossa eikä yhteystietosivua ole erikseen. Menin ensin Ilmoittaudu-sivulle, jossa oli vain linkki Harjoitukset-sivulle; vasta sieltä löytyi tieto siitä, missä, milloin ja miten toimintaan pääsee mukaan.

3 Valitse: tehty, 0:50. Haku toimi hyvin, mutta hakuehto (millä tiedolla haetaan) näkyy vain hakukentän paikkamerkissä (placeholder), ei selkeässä otsikossa.

4 Kysy: tehty, 1:15. Lomake toimii ja käsittelee virheet, mutta pakollisia kenttiä ei ole merkitty ennen lähettämistä.

5 Puhelimella: vaikeuksin, 0:45. Perussivut toimivat, mutta taulukkosivulla ilmestyy kapealla näytöllä (375 px) vaakasuuntainen vieritys ja viimeisen sarakkeen painike leikkautuu reunan yli.

## Löydökset (vakavin ensin)

### 1. Yhteys- ja aikataulutietojen löytäminen vaatii kiertotien (vakavuus 3, heuristiikka 6)

Sivustolla ei ole selkeää yhteystieto- tai infosivua, ja valikossa on erikseen "Harjoitukset" ja "Ilmoittaudu". Uutena kävijänä klikkasin ensin "Ilmoittaudu", mutta sieltä löytyi vain ohjaus "Harjoitukset"-sivulle, jossa varsinaiset ajat ja paikat olivat.

"Miksi Ilmoittaudu-sivulla ei ole suoraan tietoja tai lomaketta, vaan pitää siirtyä vielä toiselle sivulle?"

Ehdotus: Kootaan harjoitusajat, paikat ja yhteystiedot selkeämmin esille tai yhdistetään ilmoittautumisohjeet ja harjoitusaikataulu samaan näkymään.

### 2. Aktiivinen sivu ei näy valikossa ja valikko toistuu turhaan (vakavuus 2, heuristiikka 4)

Navigaatiopalkista ei näe, millä sivulla käyttäjä parhaillaan on. Lisäksi valikossa sivun yläosassa on ylimääräinen "Pikavalikko"-osio (tai valikkopainike), joka vain toistaa täsmälleen samat päävalikon linkit toiseen kertaan.

"Missä kohtaa sivustoa minä nyt olen, ja miksi tässä on kaksi samanlaista valikkoa?"

Ehdotus: Korostetaan aktiivinen sivu valikossa (esim. alleviivauksella tai värillä) ja poistetaan tarpeeton toistuva pikavalikko.

### 3. Hakukentältä puuttuu näkyvä otsikko (vakavuus 2, heuristiikka 6)

Listauksen hakukentässä hakukriteeri kerrotaan vain kentän sisäisenä placeholder-tekstinä, joka katoaa heti kun käyttäjä alkaa kirjoittaa.

"Millä kaikilla tiedoilla tästä voi oikein hakea?"

Ehdotus: Lisätään hakukentän yläpuolelle tai viereen pysyvä otsikko, joka kertoo selkeästi, mitä haetaan.

### 4. Lomakkeen pakollisia kenttiä ei ole merkitty etukäteen (vakavuus 2, heuristiikka 5)

Ilmoittautumislomakkeessa ei näy ennen lähetystä, mitkä kentät ovat pakollisia.

"Mitkä kentät tähän on pakko täyttää?"

Ehdotus: Merkitään pakolliset kentät etukäteen tähdellä (\*) tai tekstillä "(pakollinen)".

### 5. Taulukkosivu aiheuttaa vaakavierityksen kapealla näytöllä (vakavuus 2, heuristiikka 8)

Mobiilinäkymässä (375 px) taulukkosivu ei mahdu ruudulle, vaan sivulle tulee vaakasuuntainen vierityspalkki ja viimeisen sarakkeen painike työntyy näytön reunan yli.

"Sivu leviää sivusuunnassa eikä viimeisen sarakkeen nappia näe kunnolla."

Ehdotus: Kääritään taulukko vieritettävään säiliöön tai muutetaan rivit mobiilissa korttimuotoon.

## Mikä toimi

- Etusivu kertoo heti selkeästi ja kutsuvasti seuran toiminnasta ja ilmaisista kokeilukerroista.
- Hakutoiminto toimii nopeasti ja luotettavasti.
- Mobiilinäkymä (375 px) on siisti ja toimiva.
