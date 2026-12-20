# Vertaiskäytettävyystesti: hamvc3jqdx

Testattu: 20.12, läppäri + DevTools (375 px), Chrome

## 1. Ensivilkaisu

Mäkelän Tilapuoti Ilmajoella, ilmeisesti maatilamyymälä. Etusivulla on kuitenkin vain täytetekstiä (Lorem ipsum), joten jää epäselväksi, mitä tilapuoti tarkalleen tarjoaa ja kenelle se on suunnattu (myydäänkö yksityisille pieniä määriä vai vain tukkuasiakkaille).

## Tehtävät

2 Käytännöt: tehty, 0:45. Yhteystiedot ja lomake löytyivät helposti Yhteystiedot-sivulta, mutta sivujen alareunassa on pelkkä otsikko "Yhteystiedot" ilman varsinaisia tietoja.

3 Valitse: vaikeuksin, 1:50. Tuotteita voi suodattaa vain kaikki/sesonki-jaolla, ei saatavuuden mukaan. Jäi epäselväksi, ovatko kaikki sesonkituotteet saatavilla, kun osa ei-sesonkituotteista kuitenkin oli saatavilla.

4 Kysy: tehty, 1:20. Lomake reagoi virheeseen selkeästi lähetyksen jälkeen, mutta ennen lähettämistä ei näy, mitkä kentät ovat pakollisia.

5 Puhelimella: tehty, 0:30. Sivusto toimii kapealla näytöllä hyvin, asettelu ja valikko eivät hajoa.

## Löydökset (vakavin ensin)

### 1. Etusivulla on täytetekstiä oikean kuvauksen sijaan (vakavuus 3, heuristiikka 8)

Etusivulla otsikon "Tervetuloa meidän tilapuodille" alla on pelkkää Lorem ipsum -tekstiä. Kävijä ei saa tietää, mitä tuotteita tilalla on ja voiko tavallinen kuluttaja ostaa niitä pieniä määriä omaan käyttöön.

"Mitä täältä oikein voi ostaa ja kenelle tämä on?"

Ehdotus: Korvataan täyteteksti lyhyellä kuvauksella tilapuodin valikoimasta ja kerrotaan selkeästi, että tuotteita myydään myös yksityisasiakkaille.

### 2. Tuotesuodatus ei kerro tai rajaa saatavuutta selkeästi (vakavuus 2, heuristiikka 2)

Tuotesivulla suodattimina on vain "kaikki" ja "sesonki", mutta ei suodatusta saatavuuden mukaan. Kun osa muista kuin sesonkituotteista on saatavilla, jää epäselväksi, tarkoittaako "sesonki" automaattisesti sitä, että tuote on varastossa.

"Ovatko nämä kaikki sesonkituotteet nyt saatavilla?"

Ehdotus: Lisätään suodatin tai selkeä merkintä saatavuudesta (esim. "Saatavilla nyt"), jotta asiakas näkee tilanteen yhdellä silmäyksellä.

### 3. Lomakkeen pakollisia kenttiä ei ole merkitty etukäteen (vakavuus 2, heuristiikka 5)

Yhteystiedot-sivun lomakkeesta ei näe ennen lähetysnapin painamista, mitkä kentät ovat pakollisia ja mitkä vapaaehtoisia. Virheilmoitus tulee vasta, kun lomakkeen yrittää lähettää puutteellisena.

"Mitkä näistä kentistä on pakko täyttää?"

Ehdotus: Merkitään pakolliset kentät selkeästi etukäteen esimerkiksi tähdellä (\*) tai tekstillä "(pakollinen)".

### 4. Tyhjä Yhteystiedot-otsikko sivujen alareunassa (vakavuus 1, heuristiikka 4)

Jokaisen sivun alareunassa näkyy otsikko "Yhteystiedot", mutta sen alla ei ole osoitetta, aukioloaikoja eikä puhelinnumeroa. Kävijä olettaa löytävänsä perustiedot suoraan alatunnisteesta.

"Miksi tässä lukee Yhteystiedot, mutta alla ei ole mitään?"

Ehdotus: Lisätään alatunnisteeseen osoite, puhelinnumero ja aukioloajat tai poistetaan tyhjä otsikko.

## Mikä toimi

- Sivuston logo ja visuaalinen ilme viestivät heti, että kyseessä on maatilapuoti.
- Yhteydenottolomake on helppo löytää Yhteystiedot-sivulta ja se käsittelee virheet hyvin lähetyksen jälkeen.
- Mobiilinäkymä (375 px) toimii moitteettomasti ilman asetteluongelmia.
