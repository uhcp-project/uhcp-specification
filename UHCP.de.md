# Universal Human Communication Protocol (UHCP)

**Draft 0.3 · Deutsche Spezifikation des Communication JSON**

*Digitalizing the full spectrum of human communication.*

UHCP beschreibt, was ein Kommunikationspartner einem anderen mitteilt und welche Ausdruckssignale diese Mitteilung begleiten. Der gesprochene oder geschriebene Kerntext bildet die primäre Referenz. Eine Nachricht kann auch allein aus einer Geste, einem Laut oder einem anderen nichtsprachlichen Signal bestehen. Das einzige normative Austauschformat ist **Communication JSON**.

## 1. Geltungsbereich

Die Abschnitte 2 bis 7 definieren die Bedeutung und die Regeln für Nachrichten der Formatversion `0.3`. Abschnitt 8 illustriert sie anhand fiktiver Nachrichten. Das Schema in Abschnitt 9 beschreibt die maschinell prüfbare Struktur. Die Datenschutz- und Anwendungshinweise in Abschnitt 10 sind informativ. Der Status ist ein technischer Entwurf. Eine formelle Standardisierung, Interoperabilitätszertifizierung oder rechtliche Freigabe wird damit nicht beansprucht.

## 2. Grundprinzipien

- **Die äußere Nachricht ist die Protokollgrenze.** Der Sender legt fest, welche Kanäle und Ausschnitte er übermittelt. Der Inhalt des Communication JSON gibt nur den tatsächlich übermittelten Beitrag und seine mitübertragenen Signale aus den zehn Dimensionen wieder. Innerhalb dieses Umfangs gelten die Pflichtangaben aus Abschnitt 4.4. Ein mitübertragenes Lächeln, ein Seufzer oder eine abgewandte Blickrichtung kann unbeabsichtigt entstehen.
- **Ausdruck und Aussage haben eine Quelle.** „Mir geht es super!“ gibt die Äußerung der Person wieder. Ein gleichzeitig erkanntes Lächeln beschreibt einen sichtbaren Ausdruck. Beide Angaben lassen offen, wie die Person sich fühlt.
- **Direkte Auskünfte bleiben standardmäßig privat.** Tatsächlich übermittelte Worte und Ausdruckssignale können indirekt auf die Absicht des Senders, die Interpretation des Empfängers und das Empfinden beider Seiten hinweisen. Jede Seite entscheidet selbst, ob sie darüber ausdrücklich Auskunft gibt. Abschnitt 4.5 regelt diese Mitteilung. Wahrnehmung, Schlussfolgerungen, Antwortwahl und Speicherung liegen außerhalb des Protokolls.
- **Alle zehn Dimensionen stehen in beiden Richtungen zur Verfügung.** Menschen, Sensoranwendungen, Avatare und Sprachmodelle können dasselbe Format verwenden. Die Semantik ist von Modell, Plattform und Wiedergabeverfahren unabhängig.
- **Überlappung und Widerspruch sind zulässig.** Eine positive Aussage, ein hörbares Stocken und ein abgewandter Blick können dieselbe Stelle betreffen. Auch voneinander abweichende Beobachtungen mehrerer Quellen dürfen nebeneinanderstehen.
- **Unvollständigkeit und Unsicherheit bleiben sichtbar.** Unbekannte Werte werden weggelassen. Eine konkret bekannte Erfassungslücke in einem angegebenen Kanal wird erfasst, wenn dadurch ein Pflichtsignal aus Abschnitt 4.4 fehlt. Ein ausdrücklich beobachteter negativer Befund erhält einen eigenen Wert, Bezug und Herkunftsnachweis.

## 3. Die zehn Kommunikationsdimensionen

| Dimension | Schlüssel | Was sich damit übermitteln lässt |
|---|---|---|
| 1. Verbale Kommunikation | `verbal` | Wortlaut, Sprache, Wortwahl und Satzbau, Fragen, Anweisungen, Argumente und Behauptungen. Eine im Beitrag mitgeteilte Kennzeichnung der rhetorischen Form kann den Wortlaut ergänzen. |
| 2. Paraverbale Kommunikation | `paraverbal` | Stimme und Sprechweise, etwa Grundfrequenz, Lautstärke, Klangfarbe, Artikulation, Intonation, Betonung, Rhythmus, Tempo, Atmung oder hörbares Lachen. |
| 3. Nonverbale Kommunikation | `nonverbal` | Mimik, Blickkontakt und Blickrichtung, Gesten, Kopfbewegung, Körperhaltung, körperliche Reaktionen und Berührung. |
| 4. Räumliche Kommunikation | `spatial` | Abstand, Position, Orientierung und Bewegung relativ zu einer Person oder einem benannten Bezugspunkt. |
| 5. Zeitliche Kommunikation | `temporal` | Sprech- und Gesprächspausen, Dauer, Antwortverzögerungen, Unterbrechungen und Sprecherwechsel. |
| 6. Äußere Kommunikation | `appearance` | Sichtbare Kleidung, Frisur, Accessoires und Symbole. Ein Abzeichen lässt sich beschreiben. Die tatsächliche Mitgliedschaft erfordert eine eigene mitgeteilte Angabe. |
| 7. Beziehungskommunikation | `relational` | Übermittelte Anrede, ausdrücklich benannte Beziehung, Zeichen der Anerkennung oder Abgrenzung. „Sie hat mich als Kollegin vorgestellt“ ist eine zuordenbare Aussage. |
| 8. Psychologische Ausdrucksinformationen | `psychological` | Im Beitrag tatsächlich geäußerte psychologische Inhalte, etwa Bedürfnisse, Einstellungen und Erwartungen. „Ich brauche eine Pause“ steht im Wortlaut und kann bei Bedarf zusätzlich als ausdrücklich geäußertes Bedürfnis beschrieben werden. Für freiwillige Auskünfte über eigene Absichten oder Empfindungen gilt Abschnitt 4.5. |
| 9. Kontextuelle Kommunikation | `contextual` | Mitgeteilter Ort, Situation, Umgebungsgeräusche, Rollen, situative Einschränkungen oder erzählte Vorgeschichte. Eine im Gespräch erwähnte Vorgeschichte behält ihre Quelle. |
| 10. Technische Kommunikation | `technical` | Medium, Signal- und Übertragungsqualität, Verzerrung, Ausfall oder konkret bekannte Erfassungslücke. Eine verdeckte Kamera kann erklären, weshalb eine Beobachtung fehlt. |

Der Kerntext steht in `communication.verbal.text`. Zusätzliche Angaben aus jeder der zehn Dimensionen stehen in `communication.annotations`. Eine Pause hat im Kernvokabular genau einen Platz unter `temporal`. Ein währenddessen gehörtes Einatmen kann eine eigene paraverbale Annotation erhalten.

## 4. Aufbau einer Nachricht

Eine Nachricht ist ein UTF-8-kodiertes JSON-Objekt mit genau den Feldern `version`, `metadata` und `communication`. Objektschlüssel sind innerhalb ihres Objekts eindeutig. Sämtliche Zeichenketten bestehen aus Unicode-Skalarwerten. Optionale Felder werden bei fehlender Angabe weggelassen. `null`, leere Annotationslisten und leere Zeichenketten sind in diesem Draft unzulässig. Inhalt und Leerraum des Kerntextes bleiben unverändert. [JSON-Grundformat, RFC 8259](https://www.rfc-editor.org/rfc/rfc8259)

### 4.1 Welche Felder müssen ausgefüllt werden?

| Verbindlichkeit | Wann gilt sie? | Felder |
|---|---|---|
| **Immer Pflicht** | Für jede Nachricht | `version`, `metadata` mit `message_id`, `sender.id`, `receiver.id` und `communication_channels` sowie ein Inhalt unter `communication`. |
| **Bedingte Pflicht** | Die Nachricht enthält einen Kerntext. | `communication.verbal.text` und `communication.verbal.origin`. Bei einer reinen Textnachricht ist das bereits der vollständige Inhalt. |
| **Bedingte Pflicht** | Die Nachricht ist wortlos. | `communication.annotations` mit mindestens einem eigenständigen Signal (`standalone: true`), etwa einem Kopfnicken. |
| **Bedingte Pflicht** | Ton, Bild oder Berührung ist als Kanal angegeben. | Die erfassbaren Pflichtsignale des Kanals aus Abschnitt 4.4. Mindestens eine Annotation muss dem Kanal ausdrücklich zugeordnet sein. Eine bekannte Erfassungslücke kann diese Mindestbedingung erfüllen. |
| **Bedingte Pflicht** | Ein Signal wird als Annotation mitgesendet. | `dimension`, `signal`, genau ein Bezug und `origin`. Hinzu kommt `value` bei jedem Signal außer `pause`. Sprechtempo erfordert zusätzlich `baseline`, eine als `measured` gekennzeichnete Pause erfordert `duration_ms`. |
| **Bedingte Pflicht** | Eine Herkunft (`origin`) wird angegeben, beim Kerntext ebenso wie bei einer Annotation. | `kind`, `source.type` und `source.id`. |
| **Bedingte Pflicht** | Eine Nachricht ersetzt eine frühere Fassung. | `metadata.replaces` verweist auf die ersetzte Nachricht. |
| **Freiwillig** | Der Sender möchte weitere Angaben mitteilen. | Zum Beispiel Anzeigenamen, Sprachkennzeichen, Zeitstempel, ergänzender Kontext und die bezifferte Sicherheit einer Erkennung (`confidence`). |

Der tatsächlich geäußerte Wortlaut „Ich bin traurig“ steht als persönliche Aussage im Kerntext. Ein hörbares Zittern oder ein sichtbares Lächeln gehört zum jeweils erfassten Kanal, sofern es dort tatsächlich beobachtet wurde. Eine freiwillige Auskunft über das eigene Empfinden wird als eigener Beitrag nach Abschnitt 4.5 übermittelt.

### 4.2 Version und Metadaten

| Feld | Typ und Verbindlichkeit | Bedeutung |
|---|---|---|
| `version` | Pflicht, Zeichenkette `"0.3"` | Version des UHCP-Austauschformats. |
| `metadata.message_id` | Pflicht, nichtleere Zeichenkette | Kennung einer unveränderlichen Nachricht, innerhalb des Gesprächs eindeutig. Erneute Übertragung derselben Nachricht behält ihre ID. |
| `metadata.sender`, `metadata.receiver` | Pflicht, jeweils Objekt mit `id` und optional `name`, jeweils nichtleere Zeichenketten | Absender und adressierter Empfänger. Eine gesprächsbezogene ID genügt. Der Name ist ein Anzeigename und kann ein Pseudonym sein. |
| `metadata.conversation_id` | Optional, nichtleere Zeichenkette | Gemeinsamer Bezugsraum der Nachrichten. Bei Weglassen ergibt er sich aus dem Austauschkontext. |
| `metadata.reply_to` | Optional, Nachrichten-ID | Verweis auf die Nachricht im selben Gespräch, auf die geantwortet wird. |
| `metadata.replaces` | Pflicht bei Ersatzfassungen, Nachrichten-ID | Verweis auf die ersetzte Fassung desselben Senders im selben Gespräch. Die vollständige Neufassung hat eine eigene ID und eigene Textbezüge. |
| `metadata.timestamp` | Optional, Zeichenkette | Erstellungszeitpunkt der Nachricht als Datum und Uhrzeit mit UTC-Kennung oder numerischem UTC-Offset, etwa `2026-12-02T10:15:00Z`. [RFC 3339](https://www.rfc-editor.org/rfc/rfc3339) |
| `metadata.language` | Optional, Zeichenkette | Vorherrschende Sprache als Sprachkennzeichen, etwa `de` oder `de-DE`. [Sprachkennzeichen nach RFC 5646](https://www.rfc-editor.org/rfc/rfc5646) |
| `metadata.communication_channels` | Pflicht, nichtleere Liste verschiedener Werte aus `text`, `audio`, `video`, `haptic` | Kanäle, deren Ausdruck UHCP in der Nachricht wiedergibt oder für die eine bekannte Erfassungslücke mitgeteilt wird. Der Kerntext einer Audioaufnahme allein fügt der Liste keinen zusätzlichen Kanal hinzu. Ein bewusst nur als Text übermitteltes Transkript verwendet `["text"]`. |

### 4.3 Kerntext, Annotation und Herkunft

Wenn sprachlicher Inhalt vorliegt, enthält `communication.verbal` die Felder `text` und `origin`. Eine reine Textnachricht ist damit vollständig. Für eine wortlose Nachricht entfällt das gesamte Objekt `verbal`. Die Regeln für ihren Inhalt stehen in Abschnitt 5.

Jede Annotation nennt `dimension`, `signal`, genau einen Text- oder Nachrichtenbezug sowie `origin`. Der Signaltyp bestimmt, welche weiteren Felder zulässig sind. Meist steht der Inhalt in `value`. Alle Angaben einer Annotation beziehen sich auf dasselbe Signal derselben Quelle.

| Feld in `origin` | Typ | Bedeutung |
|---|---|---|
| `kind` | Pflicht, einer der vier Werte unten | Wie die konkrete Angabe zustande kam. |
| `source.type`, `source.id` | Pflicht, Kategorie und nichtleere Kennung | Kategorie der berichtenden oder erzeugenden Quelle (`person`, `sensor`, `model`, `software`) und ihre im Gespräch eindeutige Kennung. Eine Quelle kann vom Nachrichtensender abweichen. |
| `confidence` | Optional, Zahl von 0 bis 1 einschließlich | Von der Quelle angegebene Sicherheit der konkreten Erfassung oder Zuordnung. Ohne Kalibrierungsangabe lässt sich daraus keine statistische Wahrscheinlichkeit ableiten. Fehlt der Wert, ist die Sicherheit unbeziffert. |
| `uncertainty_abs` | Optional, Zahl ≥ 0 | Geschätzte absolute Messunsicherheit in der Einheit des Messwerts, nur für numerische Messungen. Bei einer gemessenen Pausendauer ist die Einheit Millisekunden. |
| `note` | Optional, nichtleere Zeichenkette | Beschreibung von Methode, Bezugsbedingungen oder einer bekannten Einschränkung, etwa einer teilweise verdeckten Sicht. |

| `kind` | Kriterium | Beispiel |
|---|---|---|
| `measured` | Eine Quelle beziffert eine erfasste physikalische oder technische Größe. | Aus dem Audiosignal ermittelte Grundfrequenz von 180 Hz. |
| `observed` | Ein Mensch oder Verfahren berichtet eine wahrnehmbare Form oder klassifiziert ein Signal. Die Beobachtung kann fehlerhaft sein. | Eine Kameraauswertung meldet ein Lächeln. Eine Spracherkennung liefert den gehörten Wortlaut. |
| `declared` | Eine benannte Quelle hat einen Inhalt oder eine Kennzeichnung ausdrücklich mitgeteilt. | Die Sprecherin sagt „Mir geht es super!“ oder kennzeichnet den eigenen Beitrag ausdrücklich als ironisch. |
| `generated` | Eine Quelle erzeugt einen Wortlaut, ein Ausdruckssignal oder einen Sollwert für dessen Wiedergabe. | Ein Avatar erhält die Ausdrucksvorgabe, mit dem Kopf zu nicken. Ob die Bewegung ausgeführt wurde, bleibt offen. |

Ein Transkript kann `observed` mit einem Erkennungsmodell als Quelle sein. Eine wörtlich zitierte Aussage kann zusätzlich `declared` mit ihrem Urheber als Quelle sein, wenn sie als eigene Angabe übermittelt wird. Bei synthetischer Sprache kann der Text `generated` sein und eine spätere Messung seiner Tonhöhe `measured`. Änderungen der Informationsart, Quelle oder Sicherheit erfordern getrennte Angaben, wenn beide Befunde übermittelt werden.

Eine Behauptung bleibt ihrem Urheber zugeordnet. Das gilt auch für eine unwahre oder bewusst irreführende Aussage. `declared` kennzeichnet die ausdrückliche Mitteilung. Der Wahrheitsgehalt und eine mögliche Täuschungsabsicht bleiben dabei offen.

Hörbares Lachen, ein gedehnter Vokal oder angehobene Augenbrauen lassen sich eigenständig beschreiben. Ironie, Sarkasmus und Humor dürfen als rhetorische Form gekennzeichnet werden, soweit der Urheber die Kennzeichnung im betreffenden Beitrag ausdrücklich mitgeteilt hat. Erklärungen zur eigenen beabsichtigten Bedeutung folgen Abschnitt 4.5. Eine Vermutung über ein verborgenes Gefühl, eine Täuschung oder eine Absicht ist auch mit niedrigem `confidence`-Wert kein zulässiges Ausdruckssignal.

### 4.4 Pflichtangaben je Kanal

Die folgenden Pflichten gelten für den übermittelten Ausschnitt eines Kanals. Der Sender muss die dort aufgeführten Signale abbilden, soweit sie tatsächlich vorhanden, hinreichend erfassbar und mit dem Vokabular darstellbar sind. Bei erzeugten Nachrichten bezeichnet `generated` die übermittelte Ausgabevorgabe. Ob diese tatsächlich wiedergegeben wurde, ist ein eigener Befund. Die Festlegung deckt die Ausdrucksmerkmale ab, die der Empfänger über diesen Kanal wahrnehmen könnte. Ein einzelner Beitrag kann mehrere Kanäle gleichzeitig nutzen.

| Kanal | Was die Nachricht enthalten muss |
|---|---|
| `text` | Den übermittelten Wortlaut mit Satzzeichen, Emojis, Zeilenumbrüchen und sonstigen enthaltenen Zeichen. Eine zusätzliche Annotation ist erforderlich, wenn übermittelte Formatierung Ausdruck trägt, etwa eine Hervorhebung, die im Kerntext nicht abgebildet ist. Dafür kann `verbal.description` mit Textbezug verwendet werden. |
| `audio` | Verständliche gesprochene Wörter als Kerntext. Hinzu kommen erfassbare Stimmführung, Betonung, Sprechtempo und Gliederung durch hörbare Pausen sowie mitübertragene Laute wie Lachen oder Seufzen. Je nach Befund können das `tone`, `pitch_hz`, `emphasis`, `speech_rate`, `pause` oder eine konkrete Beschreibung sein. Ein wortloses Lachen kann den Beitrag allein tragen. |
| `video` | Erfassbare Mimik, Blickrichtung, Gesten, Körperhaltung und Bewegung der Beteiligten im Bildausschnitt. Dazu gehören auch mitübertragene räumliche oder sichtbare Kontextmerkmale, wenn sie den Beitrag beschreiben, etwa dass jemand auf einen Gegenstand zeigt oder sich sichtbar vom Gegenüber entfernt. |
| `haptic` | Art und Verlauf einer erfassbaren Berührung oder anderen fühlbaren Einwirkung. Eine kurze Berührung an der Schulter kann als eigenständige `nonverbal.description` angegeben werden. Angaben zu Ort, Stärke oder Dauer setzen entsprechende Erfassung voraus. |

Ein erkennbares Signal kann mit einem geeigneten Wert oder mit `description` angegeben werden. Eine zusammenhängende Haltung oder Sprechweise kann über einen gemeinsamen Bezug beschrieben werden. Bei erfassten Änderungen kann derselbe Text mehrere überlappende oder aufeinanderfolgende Annotationen tragen. Die Pflichten erfordern weder Angaben zu jedem Kamerabild noch eine vollständige physikalische Rekonstruktion.

Jede Annotation eines akustischen, visuellen oder haptischen Befunds trägt `channel` mit ihrem Kanal aus `metadata.communication_channels`. Für `audio` gehören dazu `paraverbal`, `temporal` und `contextual`, für `video` `nonverbal`, `spatial`, `appearance` und `contextual`, für `haptic` `nonverbal`. Für diese Befunde ist `origin.kind` entweder `measured`, `observed` oder `generated`. Eine Aussage im Kerntext wie „Ich flüstere gerade“ gehört zum Wortlaut. Eine Annotation der tatsächlich erfassten Stimmgebung ist ein eigener akustischer Befund.

Verhindert eine bekannte technische Störung die Erfassung eines Pflichtsignals in Ton, Bild oder Haptik, trägt eine Annotation mit `technical.channel_issue` den betroffenen `channel` und nach Möglichkeit den Textbezug des Ausfalls. Ein verdecktes Gesicht kann etwa als `occluded` erfasst werden. Der fehlende Signalwert entfällt. Jeder aufgeführte Ton-, Bild- oder Haptikkanal muss mindestens einen zugeordneten Befund oder eine konkret bekannte Kanallücke enthalten. Bei einer reinen Textnachricht ohne zusätzliche Formatierung genügt als Inhalt der Kerntext.

### 4.5 Indirekte Hinweise und freiwillige Auskunft

Wortwahl, Betonung, Gestik und andere übermittelte Signale können die Absicht und das Empfinden des Senders indirekt vermitteln. Der Sender darf diese Signale gezielt einsetzen, um das Verständnis seines Beitrags zu beeinflussen. Wird eine Reaktion des Empfängers übermittelt, können etwa eine Rückfrage, Zögern oder ein Stirnrunzeln indirekt auf seine Interpretation oder sein Empfinden hinweisen. Das Communication JSON bildet die tatsächlich übermittelten Signale ab. Welche Absicht, Interpretation oder Empfindung dahintersteht, bleibt aus diesen Signalen allein offen. Aus ihnen abgeleitete Vermutungen dürfen in keinem Feld als innere Zustände eingetragen werden.

Die direkte Auskunft über die eigene Absicht, Interpretation oder Empfindung bleibt standardmäßig privat. Entscheidet sich die betreffende Person ausdrücklich dafür, sie mitzuteilen, ist eine separate Communication-JSON-Nachricht erforderlich. Der ursprüngliche Sender kann so erklären, was er mit seiner Nachricht meinte oder erreichen wollte, oder wie er sich dabei fühlte. Der ursprüngliche Empfänger kann als Sender einer neuen Nachricht schildern, wie er den Beitrag verstanden hat oder was er dabei empfand. Absicht, Interpretation und Empfinden sind jeweils als eigene Nachricht zu übermitteln, wenn eine Person mehrere dieser Arten von Auskunft geben möchte.

Die Auskunft selbst steht ausdrücklich formuliert ausschließlich in `communication.verbal.text` dieser Nachricht. Jede Auskunftsnachricht hat ihre eigene `metadata.message_id` und kann über `metadata.reply_to` auf die betreffende Nachricht im selben Gespräch verweisen. Die für diese neue Nachricht tatsächlich übermittelten Ausdruckssignale dürfen nach den allgemeinen Regeln mitgeführt werden. Die Auskunft darf auch nicht über eine Annotation im ursprünglichen Beitrag, eine Herkunftsnotiz oder ein Erweiterungsfeld übermittelt werden.

Bei der Erfassung eines bereits gesprochenen oder geschriebenen Beitrags wird dessen tatsächlich geäußerter Wortlaut vollständig wiedergegeben, einschließlich darin bereits ausgesprochener persönlicher Aussagen. Das begründet keine zusätzliche Auskunftsnachricht und keine private Zuschreibung. Die Regel für getrennte Nachrichten gilt für die jeweils bewusst als eigene Auskunft gesendeten Beiträge.

## 5. Textbezüge und Zeit

### 5.1 Zähleinheit und Grenzen

Die Positionen zählen **Unicode-Skalarwerte** ab null in der logischen Reihenfolge des dekodierten Werts von `verbal.text`. JSON-Escapes werden dabei aufgelöst. Ein gültiges Surrogatpaar in einem JSON-Escape ergibt einen Skalarwert. Isolierte Surrogate sind unzulässig. Es gibt keine implizite Normalisierung, Kürzung oder Änderung von Zeilenenden. Leerzeichen, Satzzeichen und kombinierende Zeichen zählen mit. Ein CR gefolgt von LF zählt als zwei. Bytepositionen, UTF-16-Codeeinheiten und sichtbare Schriftzeichen können andere Grenzen ergeben. [Unicode-Glossar](https://www.unicode.org/glossary/#unicode_scalar_value)

Der JSON-String `"A\uD83D\uDE42e\u0301"` ergibt vier Skalarwerte. `[1, 2)` bezeichnet das Emoji 🙂, `[2, 4)` das `e` mit kombinierendem Akut. Die vorkomponierte Schreibweise `"A🙂é"` enthält drei Skalarwerte und hat eigene Positionen.

| Bezug in der Annotation | Bedeutung | Gültigkeit bei Textlänge N |
|---|---|---|
| `"span": [s, e]` | Der Abschnitt ab Position s bis ausschließlich e. | Ganzzahlen, `0 ≤ s < e ≤ N`. Ein Span enthält mindestens einen Skalarwert. |
| `"anchor": p` | Eine Grenze zwischen Zeichen. Ein dort verankertes Ereignis verbraucht kein Textzeichen. | Ganzzahl, `0 ≤ p ≤ N`. Null liegt vor dem ersten, N hinter dem letzten Zeichen. |
| `"global": true` | Eigenschaft der Nachricht als Ganzes, etwa der Aufnahmesituation. | Mit und ohne Kerntext zulässig. Ein globaler Kontext behauptet keine kontinuierliche Beobachtung. |
| `"standalone": true` | Eigenständiger nichtsprachlicher Beitrag, etwa ein Kopfnicken. | Nur ohne Kerntext. Mindestens eine solche Annotation trägt jede wortlose Nachricht. Weitere globale Angaben sind möglich. |

Eine Annotation trägt genau einen dieser vier Bezüge. Die Schreibweise `[s, e)` in Erläuterungen bezeichnet dasselbe Intervall wie das JSON-Array `[s, e]`. Mehrere Annotationen dürfen gleiche, verschachtelte oder teilweise überlappende Spans und denselben Anker haben. Ihre Listenreihenfolge bestimmt weder Vorrang noch Abspielreihenfolge. Zwei Signale am selben Anker haben somit dieselbe Textposition. Ihre zeitliche Reihenfolge bleibt offen.

Jeder Bezug gilt ausschließlich für den Kerntext der eigenen Nachrichtenfassung. Nach einer Transkriptkorrektur, Übersetzung oder Normalisierung gelten die alten Zahlen nicht automatisch für den neuen Text. Eine übermittelte Korrektur verwendet `metadata.replaces` und bezieht alle Annotationen auf den vollständig mitgelieferten neuen Inhalt.

### 5.2 Sprechtempo und Pausen

`paraverbal.speech_rate` gibt das relative Tempo für einen Span oder die gesamte Textnachricht an. `value` ist ein positiver Faktor. Das Pflichtfeld `baseline` benennt die Bezugsrate einschließlich ihrer Bedeutung, etwa „4 gesprochene Silben pro Sekunde, ohne Pausen“. Bei derselben Basis bedeutet `1.0` Referenztempo und `1.2` ein um 20 Prozent erhöhtes Tempo. Ein Messwert kann eine Aufnahme beschreiben, ein generierter Wert ein Wiedergabetempo vorgeben. Ohne Tempoangabe ist kein Faktor zugesichert.

`temporal.pause` setzt ein Ereignis an einen Anker oder bildet ein eigenständiges Schweigen ab. Seine optionale `duration_ms` ist eine ganze Zahl ≥ 0. Fehlt die Dauer, ist die Pause weiterhin mitgeteilt. Der Wert `0` bezeichnet ausdrücklich eine Dauer von null Millisekunden. Eine Pause verändert die Indizes des Kerntextes nicht.

Identische Textstellen bleiben bei jeder Wiedergabegeschwindigkeit identisch adressierbar. Ein Tempoverhältnis liefert für sich weder Silbengrenzen noch absolute Zeitpunkte. UHCP verlangt keine Rekonstruktion des ursprünglichen Zeitverlaufs. Technische Zeitstempel können bei der Erfassung freiwillig zur Ausrichtung von Ton, Bild und Transkript dienen. Der Erstellungszeitpunkt in den Metadaten hat eine andere Aufgabe.

## 6. Kernvokabular und Datentypen

Abschnitt 4.4 legt fest, welche Signale je Kanal abzubilden sind. Für jedes übermittelte Signal gelten die unten stehenden Bedingungen. Die Schreibweise `dimension.signal` steht für die beiden gleichnamigen JSON-Felder. Freitext kann die Sprache der Nachricht verwenden. Bei festen Schlüsseln zählt die Groß- und Kleinschreibung. Außer bei `pause` ist `value` für das gewählte Signal Pflicht.

| Dimension und Signal | Wert oder Zusatzfeld | Semantik |
|---|---|---|
| `verbal.claim` | Zeichenkette, nur `declared` | Ausdrücklich geäußerte Behauptung, deren Wahrheitsgehalt offenbleibt. |
| `verbal.rhetorical_style` | `irony`, `sarcasm` oder `humor`, nur `declared` | Vom Urheber im selben Beitrag ausdrücklich mitgeteilte Kennzeichnung der rhetorischen Form. |
| `paraverbal.tone` | `whispered`, `breathy` oder `pressed` | Flüsternde, hauchige oder gepresste Stimmgebung. |
| `paraverbal.pitch_hz` | Zahl > 0, Hertz | Stimmgrundfrequenz. Ein stimmloser Abschnitt besitzt keinen gültigen Grundfrequenzwert. |
| `paraverbal.emphasis` | Zahl in [0, 1] | Relative Betonungsstärke in der Skala der Quelle, von keiner bis zur stärksten Betonung. |
| `paraverbal.speech_rate` | Zahl > 0 plus Zeichenkette `baseline` | Relatives Sprechtempo gemäß Abschnitt 5.2. |
| `nonverbal.facial_expression` | `smile`, `frown` oder `raised_eyebrows` | Lächeln, Stirnrunzeln oder angehobene Augenbrauen. |
| `nonverbal.gesture` | `nod`, `head_shake` oder `wave` | Nicken, Kopfschütteln oder Winken. |
| `nonverbal.eye_contact` | Boolean | Berichteter Blickkontakt zwischen Sender und Empfänger. Bei `observed` bezeichnet `false` ausdrücklich beobachteten fehlenden Blickkontakt im angegebenen Bezug. |
| `spatial.distance_m` | Zahl ≥ 0, Meter | Abstand zwischen Sender und Empfänger. Ein benannter Messbezug kann in `origin.note` stehen. |
| `temporal.pause` | Optional `duration_ms`, kein `value` | Pause am Anker oder eigenständiges Schweigen. Eine Messung braucht einen Zahlenwert. |
| `temporal.duration_ms` | Ganze Zahl ≥ 0, Millisekunden | Dauer des bezeichneten Abschnitts, Ereignisses oder bei `global` des gesamten Beitrags. |
| `appearance.clothing` | Zeichenkette | Beschreibung der Kleidung, etwa „blaue Jacke“. |
| `relational.form_of_address` | Zeichenkette | Kommunizierte Anrede, etwa „Frau Dr. Meyer“. |
| `relational.relationship_statement` | Zeichenkette, nur `declared` | Ausdrücklich benannte Beziehung, etwa „Wir sind Kollegen“. |
| `contextual.setting` | Zeichenkette | Beobachteter, beschriebener oder für eine Darstellung vorgegebener situativer Rahmen. |
| `technical.channel_issue` | `clipping`, `dropout`, `occluded` oder `unavailable` | Übersteuerung, Aussetzer, verdeckter Erfassungsbereich oder bekannter Kanalausfall. |
| Jede Dimension mit `description` | Zeichenkette | Weitere konkrete Mitteilung oder beschreibbares Ausdruckssignal, etwa „hörbares Einatmen“ oder „wendet den Kopf nach links“. Es gelten dieselben Herkunfts- und Bedeutungsregeln. |

Die Herkunftsart `measured` setzt einen numerischen Messwert voraus. Bei `pause` trägt `duration_ms` diesen Wert. Ein numerischer Sollwert trägt `generated`, wenn er für die Wiedergabe erzeugt wurde. Auch für frei formulierte Annotationen gelten die Regeln für Absichten, Interpretationen und Empfindungen aus Abschnitt 4.5. Die Wahl der Dimension verleiht einer Aussage keine zusätzliche Beweiskraft.

## 7. Versionierung und Erweiterung

Das Feld `version` gibt die Formatspezifikation an, nach der eine Nachricht aufgebaut ist und geprüft wird. Für dieses Format lautet der Wert `"0.3"`. Änderungen an Indexzählung, Einheiten, Wertebedeutung oder zulässigen Feldern erfordern eine eigene Versionskennung.

Ein zusätzliches Signal innerhalb einer bestehenden Dimension kann einen qualifizierten Namen tragen, etwa `x-org.example.head_angle_deg`. Nach `x-` folgen mindestens zwei durch Punkte getrennte Bestandteile aus Kleinbuchstaben, Ziffern und Unterstrichen, die jeweils mit einem Kleinbuchstaben beginnen. Der Herausgeber wählt einen unterscheidbaren Namensraum und dokumentiert Wert, Einheit, zulässige Herkunft und Bezüge. `value` ist eine nichtleere Zeichenkette, eine Zahl oder ein Boolean. Für komplexere Formen ist eine künftige Versionsdefinition erforderlich.

Erweiterungen sind optionale Zusatzinformationen. Der Kern einer Nachricht muss ohne Kenntnis der Erweiterung dieselbe Bedeutung behalten. Felder des Kernformats, Textpositionen und Herkunftsangaben haben auch bei erweiterten Signalen ihre hier definierte Bedeutung. Diese Regel erlaubt eine schrittweise Erweiterung des Vokabulars bei einer einzigen Austauschsyntax.

## 8. Beispielnachrichten

### 8.1 Textnachricht mit den Pflichtfeldern

Kim schreibt „Ich bin traurig.“ Der gewöhnlich formatierte Wortlaut enthält die gesamte Mitteilung. Die Herkunft gibt an, dass Kim den Text selbst geäußert hat.

Dieses JSON-Beispiel steht unter der [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/).

```json
{
  "version": "0.3",
  "metadata": {
    "message_id": "m-00",
    "sender": { "id": "p-7" },
    "receiver": { "id": "a-2" },
    "communication_channels": ["text"]
  },
  "communication": {
    "verbal": {
      "text": "Ich bin traurig.",
      "origin": {
        "kind": "declared",
        "source": { "type": "person", "id": "p-7" }
      }
    }
  }
}
```

### 8.2 Gesprochene Nachricht mit Ton und Bild

Der Beispielsatz lautet exakt **„Hallo wie geht es dir? Mir geht es super!“**. Die deutschen Anführungszeichen gehören zur Erläuterung. Der Kerntext hat 41 Skalarwerte.

| Bezug | Ausschnitt oder Position |
|---|---|
| `[0, 20)` | `Hallo wie geht es di` – genau die ersten 20 Zeichen, bis zum „i“ in „dir“. |
| `[0, 22)` | `Hallo wie geht es dir?` – die ganze Frage einschließlich Fragezeichen. |
| `anchor = 22` | Unmittelbar nach dem Fragezeichen und vor dem Leerzeichen an Index 22. |
| `[23, 41)` | `Mir geht es super!` – die zweite Äußerung einschließlich Ausrufezeichen. |
| `[35, 40)` | `super` – die fünf betonten Buchstaben. |
| `[0, 41)` | Der gesamte Kerntext. `anchor = 41` liegt dahinter. |

Dieses JSON-Beispiel steht unter der [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/).

```json
{
  "version": "0.3",
  "metadata": {
    "message_id": "m-01",
    "conversation_id": "dialog-7",
    "sender": { "id": "p-7", "name": "Kim" },
    "receiver": { "id": "a-2", "name": "Nova" },
    "timestamp": "2026-12-02T10:15:00Z",
    "language": "de-DE",
    "communication_channels": ["audio", "video"]
  },
  "communication": {
    "verbal": {
      "text": "Hallo wie geht es dir? Mir geht es super!",
      "origin": {
        "kind": "observed",
        "source": { "type": "model", "id": "transkript-a" },
        "confidence": 0.97
      }
    },
    "annotations": [
      {
        "dimension": "nonverbal", "signal": "facial_expression", "channel": "video",
        "span": [0, 20], "value": "smile",
        "origin": {
          "kind": "observed", "source": { "type": "model", "id": "bild-a" },
          "confidence": 0.92
        }
      },
      {
        "dimension": "paraverbal", "signal": "pitch_hz", "channel": "audio",
        "span": [0, 22], "value": 180,
        "origin": {
          "kind": "measured", "source": { "type": "software", "id": "ton-a" },
          "uncertainty_abs": 3, "note": "Median der stimmhaften Abschnitte."
        }
      },
      {
        "dimension": "temporal", "signal": "pause", "channel": "audio",
        "anchor": 22, "duration_ms": 400,
        "origin": {
          "kind": "measured", "source": { "type": "software", "id": "ton-a" }
        }
      },
      {
        "dimension": "paraverbal", "signal": "speech_rate", "channel": "audio",
        "span": [23, 41], "value": 1.2,
        "baseline": "4 gesprochene Silben pro Sekunde, ohne Pausen",
        "origin": {
          "kind": "measured", "source": { "type": "software", "id": "ton-a" }
        }
      },
      {
        "dimension": "paraverbal", "signal": "emphasis", "channel": "audio",
        "span": [35, 40], "value": 0.8,
        "origin": {
          "kind": "observed", "source": { "type": "model", "id": "prosodie-a" }
        }
      },
      {
        "dimension": "contextual", "signal": "setting",
        "global": true, "value": "Gespräch im Innenraum",
        "origin": {
          "kind": "declared", "source": { "type": "person", "id": "p-7" }
        }
      }
    ]
  }
}
```

In der Frage überlappen sich das beobachtete Lächeln aus dem Bild und die Tonhöhenmessung aus dem Ton. Für das „r“ in „dir“ liegt keine Aussage über das Lächeln vor. Die Pause belegt keinen Buchstaben. Die Betonung von „super“ liegt innerhalb des Abschnitts, auf den sich die Tempoangabe bezieht. Die Zahl `0.8` beziffert die Stärke der Betonung. Die `0.92` beim Lächeln beziffert die Sicherheit der Erkennung.

### 8.3 Wortlose Antwort

Nova antwortet mit einem für den Avatar erzeugten Nicken. Die Nachricht braucht weder einen leeren Kerntext noch einen künstlichen Anker. Mit `reply_to` bleibt erkennbar, welche Nachricht Nova beantwortet.

Dieses JSON-Beispiel steht unter der [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/).

```json
{
  "version": "0.3",
  "metadata": {
    "message_id": "m-02",
    "conversation_id": "dialog-7",
    "reply_to": "m-01",
    "sender": { "id": "a-2", "name": "Nova" },
    "receiver": { "id": "p-7" },
    "communication_channels": ["video"]
  },
  "communication": {
    "annotations": [
      {
        "dimension": "nonverbal", "signal": "gesture", "channel": "video",
        "standalone": true, "value": "nod",
        "origin": {
          "kind": "generated", "source": { "type": "software", "id": "avatar-a" }
        }
      }
    ]
  }
}
```

### 8.4 Verständlicher Wortlaut bei verzerrtem Ton

Kims Wortlaut ist verständlich. Die übersteuerte Aufnahme lässt die Stimmführung und Sprechrhythmik in diesem Beispiel nicht zuverlässig erkennen. Die Nachricht gibt den überlieferten Wortlaut und die bekannte technische Störung wieder.

Dieses JSON-Beispiel steht unter der [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/).

```json
{
  "version": "0.3",
  "metadata": {
    "message_id": "m-03",
    "sender": { "id": "p-7" },
    "receiver": { "id": "a-2" },
    "communication_channels": ["audio"]
  },
  "communication": {
    "verbal": {
      "text": "Gut, dann bis morgen.",
      "origin": {
        "kind": "observed",
        "source": { "type": "model", "id": "transkript-a" }
      }
    },
    "annotations": [
      {
        "dimension": "technical", "signal": "channel_issue", "channel": "audio",
        "global": true, "value": "clipping",
        "origin": {
          "kind": "observed",
          "source": { "type": "software", "id": "ton-a" },
          "note": "Übersteuerung verhindert die zuverlässige Erfassung der Stimmführung und Sprechrhythmik."
        }
      }
    ]
  }
}
```

### 8.5 Getrennte Nachrichten für eine freiwillige Klarstellung

Kim sagt „Das war schnell.“ und lächelt. In `m-10` stehen der tatsächlich gesprochene Wortlaut und das beobachtete Lächeln. Anschließend entscheiden sich Kim und Lea, jeweils zwei eigene Angaben zu übermitteln. Jede Zeile steht für eine eigene Communication-JSON-Nachricht.

| Nachricht | Absender | Art der Auskunft | Kerntext |
|---|---|---|---|
| `m-11` | Kim | Absicht | „Ich wollte deine Arbeit loben.“ |
| `m-12` | Kim | Empfinden | „Ich war dabei erleichtert.“ |
| `m-13` | Lea | Interpretation | „Ich habe deine Bemerkung zunächst als Kritik verstanden.“ |
| `m-14` | Lea | Empfinden | „Ich war danach verunsichert.“ |

Die folgenden Daten zeigen `m-11`. Die Art der Auskunft geht aus dem Wortlaut hervor. Der Verweis `reply_to` bezieht sich auf den ursprünglichen Beitrag.

Dieses JSON-Beispiel steht unter der [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/).

```json
{
  "version": "0.3",
  "metadata": {
    "message_id": "m-11",
    "sender": { "id": "p-kim" },
    "receiver": { "id": "p-lea" },
    "reply_to": "m-10",
    "communication_channels": ["text"]
  },
  "communication": {
    "verbal": {
      "text": "Ich wollte deine Arbeit loben.",
      "origin": {
        "kind": "declared",
        "source": { "type": "person", "id": "p-kim" }
      }
    }
  }
}
```

### 8.6 Eine bewusst unwahre Aussage

Kim sagt zu Lea „Ich habe die Datei gesendet.“ Damit will Kim bei Lea den Eindruck erwecken, dass die Datei unterwegs ist, obwohl Kim sie noch nicht gesendet hat. Der ausgesprochene Satz steht als Behauptung im Kerntext. Eine hörbare Pause kann separat als beobachtetes Zeitsignal erfasst werden. Ob und warum Kim täuschen wollte, bleibt aus dem Satz und der Pause allein offen. Wenn Kim die eigene Absicht später ausdrücklich mitteilt, sendet Kim dafür eine neue Nachricht nach Abschnitt 4.5.

Lea erhält außerdem eine Meldung, dass im Versandprotokoll zum fraglichen Zeitpunkt kein Versand der Datei verzeichnet ist. Beide Angaben behalten ihre jeweilige Quelle. Lea kann die Abweichung als Hinweis auf eine mögliche Täuschung deuten. Auch ein Irrtum oder ein unvollständiges Protokoll kann sie erklären. Möchte Lea ihren Verdacht mitteilen, sendet sie ihn als eigene Interpretation nach Abschnitt 4.5 im Kerntext einer neuen Nachricht, etwa „Ich vermute, dass du mich über den Versand täuschen wolltest.“

## 9. JSON-Schema und ergänzende Gültigkeitsregeln

Das folgende Schema gilt für genau eine Communication-Nachricht des Drafts 0.3. Es prüft die Pflichtfelder, die Zuordnung zwischen Kanalliste und Annotationen, Wertetypen, Signalnamen und die Struktur der Textbezüge. Ob alle tatsächlich erfassbaren Pflichtsignale aus Abschnitt 4.4 wiedergegeben wurden, lässt sich nur anhand der Quelle beurteilen. [JSON Schema Draft 2020-12](https://json-schema.org/draft/2020-12)

Das eingebettete Schema steht unter der [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/). Es ist auch als [communication.schema.json](schema/communication.schema.json) verfügbar.

```json
{
  "$schema": "https://json-schema.org/draft/2020-12/schema",
  "title": "UHCP Communication JSON 0.3",
  "type": "object",
  "additionalProperties": false,
  "required": ["version", "metadata", "communication"],
  "properties": {
    "version": { "const": "0.3" },
    "metadata": { "$ref": "#/$defs/metadata" },
    "communication": { "$ref": "#/$defs/communication" }
  },
  "allOf": [
    {
      "if": { "properties": { "metadata": { "properties": {
        "communication_channels": { "contains": { "const": "text" } }
      } } } },
      "then": { "properties": { "communication": { "required": ["verbal"] } } }
    },
    {
      "if": { "properties": { "metadata": { "properties": {
        "communication_channels": { "contains": { "const": "audio" } }
      } } } },
      "then": { "$ref": "#/$defs/withAudio" },
      "else": { "not": { "$ref": "#/$defs/withAudio" } }
    },
    {
      "if": { "properties": { "metadata": { "properties": {
        "communication_channels": { "contains": { "const": "video" } }
      } } } },
      "then": { "$ref": "#/$defs/withVideo" },
      "else": { "not": { "$ref": "#/$defs/withVideo" } }
    },
    {
      "if": { "properties": { "metadata": { "properties": {
        "communication_channels": { "contains": { "const": "haptic" } }
      } } } },
      "then": { "$ref": "#/$defs/withHaptic" },
      "else": { "not": { "$ref": "#/$defs/withHaptic" } }
    }
  ],
  "$defs": {
    "withAudio": {
      "properties": { "communication": {
        "required": ["annotations"],
        "properties": { "annotations": { "contains": {
          "required": ["channel"], "properties": { "channel": { "const": "audio" } }
        } } }
      } }
    },
    "withVideo": {
      "properties": { "communication": {
        "required": ["annotations"],
        "properties": { "annotations": { "contains": {
          "required": ["channel"], "properties": { "channel": { "const": "video" } }
        } } }
      } }
    },
    "withHaptic": {
      "properties": { "communication": {
        "required": ["annotations"],
        "properties": { "annotations": { "contains": {
          "required": ["channel"], "properties": { "channel": { "const": "haptic" } }
        } } }
      } }
    },
    "string": { "type": "string", "minLength": 1 },
    "natural": { "type": "integer", "minimum": 0 },
    "positive": { "type": "number", "exclusiveMinimum": 0 },
    "unitInterval": { "type": "number", "minimum": 0, "maximum": 1 },
    "participant": {
      "type": "object", "additionalProperties": false,
      "required": ["id"],
      "properties": {
        "id": { "$ref": "#/$defs/string" },
        "name": { "$ref": "#/$defs/string" }
      }
    },
    "metadata": {
      "type": "object", "additionalProperties": false,
      "required": ["message_id", "sender", "receiver", "communication_channels"],
      "properties": {
        "message_id": { "$ref": "#/$defs/string" },
        "conversation_id": { "$ref": "#/$defs/string" },
        "reply_to": { "$ref": "#/$defs/string" },
        "replaces": { "$ref": "#/$defs/string" },
        "sender": { "$ref": "#/$defs/participant" },
        "receiver": { "$ref": "#/$defs/participant" },
        "timestamp": { "type": "string", "format": "date-time" },
        "language": { "$ref": "#/$defs/string" },
        "communication_channels": {
          "type": "array", "minItems": 1, "uniqueItems": true,
          "items": { "enum": ["text", "audio", "video", "haptic"] }
        }
      }
    },
    "source": {
      "type": "object", "additionalProperties": false,
      "required": ["type", "id"],
      "properties": {
        "type": { "enum": ["person", "sensor", "model", "software"] },
        "id": { "$ref": "#/$defs/string" }
      }
    },
    "origin": {
      "type": "object", "additionalProperties": false,
      "required": ["kind", "source"],
      "properties": {
        "kind": { "enum": ["measured", "observed", "declared", "generated"] },
        "source": { "$ref": "#/$defs/source" },
        "confidence": { "$ref": "#/$defs/unitInterval" },
        "uncertainty_abs": { "type": "number", "minimum": 0 },
        "note": { "$ref": "#/$defs/string" }
      },
      "if": { "required": ["uncertainty_abs"] },
      "then": { "properties": { "kind": { "const": "measured" } } }
    },
    "declared": { "properties": { "kind": { "const": "declared" } } },
    "verbal": {
      "type": "object", "additionalProperties": false,
      "required": ["text", "origin"],
      "properties": {
        "text": { "$ref": "#/$defs/string" },
        "origin": {
          "$ref": "#/$defs/origin",
          "properties": { "kind": { "enum": ["observed", "declared", "generated"] } }
        }
      }
    },
    "communication": {
      "type": "object", "additionalProperties": false,
      "properties": {
        "verbal": { "$ref": "#/$defs/verbal" },
        "annotations": {
          "type": "array", "minItems": 1,
          "items": { "$ref": "#/$defs/annotation" }
        }
      },
      "if": { "required": ["verbal"] },
      "then": {
        "properties": { "annotations": { "items": { "not": { "required": ["standalone"] } } } }
      },
      "else": {
        "required": ["annotations"],
        "properties": {
          "annotations": {
            "contains": { "required": ["standalone"] },
            "items": {
              "anyOf": [ { "required": ["standalone"] }, { "required": ["global"] } ],
              "properties": {
                "dimension": { "not": { "const": "verbal" } },
                "signal": { "not": { "const": "speech_rate" } }
              }
            }
          }
        }
      }
    },
    "annotation": {
      "type": "object", "additionalProperties": false,
      "required": ["dimension", "signal", "origin"],
      "properties": {
        "dimension": { "enum": [
          "verbal", "paraverbal", "nonverbal", "spatial", "temporal",
          "appearance", "relational", "psychological", "contextual", "technical"
        ] },
        "signal": { "$ref": "#/$defs/string" },
        "span": {
          "type": "array", "minItems": 2, "maxItems": 2,
          "items": { "$ref": "#/$defs/natural" }
        },
        "anchor": { "$ref": "#/$defs/natural" },
        "global": { "const": true },
        "standalone": { "const": true },
        "channel": { "enum": ["audio", "video", "haptic"] },
        "origin": { "$ref": "#/$defs/origin" },
        "value": { "oneOf": [
          { "$ref": "#/$defs/string" }, { "type": "number" }, { "type": "boolean" }
        ] },
        "duration_ms": { "$ref": "#/$defs/natural" },
        "baseline": { "$ref": "#/$defs/string" }
      },
      "oneOf": [
        { "required": ["span"] }, { "required": ["anchor"] },
        { "required": ["global"] }, { "required": ["standalone"] }
      ],
      "allOf": [
        { "$ref": "#/$defs/vocabulary" },
        {
          "if": { "required": ["channel"] },
          "then": {
            "properties": { "origin": { "properties": {
              "kind": { "enum": ["measured", "observed", "generated"] }
            } } },
            "anyOf": [
              { "properties": {
                "dimension": { "const": "technical" }, "signal": { "const": "channel_issue" }
              } },
              { "properties": {
                "channel": { "const": "audio" },
                "dimension": { "enum": ["paraverbal", "temporal", "contextual"] }
              } },
              { "properties": {
                "channel": { "const": "video" },
                "dimension": { "enum": ["nonverbal", "spatial", "appearance", "contextual"] }
              } },
              { "properties": {
                "channel": { "const": "haptic" }, "dimension": { "const": "nonverbal" }
              } }
            ]
          }
        },
        {
          "if": { "properties": { "signal": { "const": "pause" } } },
          "then": {
            "not": { "required": ["value"] },
            "anyOf": [ { "required": ["anchor"] }, { "required": ["standalone"] } ]
          },
          "else": { "required": ["value"], "not": { "required": ["duration_ms"] } }
        },
        {
          "if": { "properties": { "signal": { "const": "speech_rate" } } },
          "then": {
            "required": ["baseline"],
            "anyOf": [ { "required": ["span"] }, { "required": ["global"] } ]
          },
          "else": { "not": { "required": ["baseline"] } }
        },
        {
          "if": { "properties": { "origin": { "properties": { "kind": { "const": "measured" } } } } },
          "then": { "anyOf": [
            { "required": ["value"], "properties": { "value": { "type": "number" } } },
            { "required": ["duration_ms"] }
          ] }
        }
      ]
    },
    "vocabulary": {
      "oneOf": [
        { "properties": {
          "dimension": { "const": "verbal" }, "signal": { "const": "claim" },
          "value": { "$ref": "#/$defs/string" }, "origin": { "$ref": "#/$defs/declared" }
        } },
        { "properties": {
          "dimension": { "const": "verbal" }, "signal": { "const": "rhetorical_style" },
          "value": { "enum": ["irony", "sarcasm", "humor"] }, "origin": { "$ref": "#/$defs/declared" }
        } },
        { "properties": {
          "dimension": { "const": "paraverbal" }, "signal": { "const": "tone" },
          "value": { "enum": ["whispered", "breathy", "pressed"] }
        } },
        { "properties": {
          "dimension": { "const": "paraverbal" }, "signal": { "enum": ["pitch_hz", "speech_rate"] },
          "value": { "$ref": "#/$defs/positive" }
        } },
        { "properties": {
          "dimension": { "const": "paraverbal" }, "signal": { "const": "emphasis" },
          "value": { "$ref": "#/$defs/unitInterval" }
        } },
        { "properties": {
          "dimension": { "const": "nonverbal" }, "signal": { "const": "facial_expression" },
          "value": { "enum": ["smile", "frown", "raised_eyebrows"] }
        } },
        { "properties": {
          "dimension": { "const": "nonverbal" }, "signal": { "const": "gesture" },
          "value": { "enum": ["nod", "head_shake", "wave"] }
        } },
        { "properties": {
          "dimension": { "const": "nonverbal" }, "signal": { "const": "eye_contact" },
          "value": { "type": "boolean" }
        } },
        { "properties": {
          "dimension": { "const": "spatial" }, "signal": { "const": "distance_m" },
          "value": { "type": "number", "minimum": 0 }
        } },
        { "properties": {
          "dimension": { "const": "temporal" }, "signal": { "const": "pause" }
        } },
        { "properties": {
          "dimension": { "const": "temporal" }, "signal": { "const": "duration_ms" },
          "value": { "$ref": "#/$defs/natural" }
        } },
        { "properties": {
          "dimension": { "const": "appearance" }, "signal": { "const": "clothing" },
          "value": { "$ref": "#/$defs/string" }
        } },
        { "properties": {
          "dimension": { "const": "relational" }, "signal": { "const": "form_of_address" },
          "value": { "$ref": "#/$defs/string" }
        } },
        { "properties": {
          "dimension": { "const": "relational" }, "signal": { "const": "relationship_statement" },
          "value": { "$ref": "#/$defs/string" }, "origin": { "$ref": "#/$defs/declared" }
        } },
        { "properties": {
          "dimension": { "const": "contextual" }, "signal": { "const": "setting" },
          "value": { "$ref": "#/$defs/string" }
        } },
        { "properties": {
          "dimension": { "const": "technical" }, "signal": { "const": "channel_issue" },
          "value": { "enum": ["clipping", "dropout", "occluded", "unavailable"] }
        } },
        { "properties": {
          "signal": { "const": "description" }, "value": { "$ref": "#/$defs/string" }
        } },
        { "properties": {
          "signal": { "pattern": "^x-[a-z][a-z0-9_]*(\\.[a-z][a-z0-9_]*)+(?![\\s\\S])" }
        } }
      ]
    }
  }
}
```

Für die Gültigkeit einer Nachricht gelten zusätzlich die folgenden inhaltlichen und nachrichtenübergreifenden Bedingungen. Eine erfolgreiche Strukturprüfung allein genügt dafür nicht.

1. Jeder Span erfüllt `s < e ≤ N`, jeder Anker `p ≤ N`, jeweils für die tatsächliche Skalarwertfolge dieser Nachricht. Verbalannotationen und Angaben zum Sprechtempo setzen einen Kerntext voraus.
2. Die Übertragung hat eindeutige Objektschlüssel und gültige Unicode-Skalarwerte. Ein Datum muss auch kalendarisch gültig sein und einen UTC-Bezug enthalten. Das Sprachkennzeichen folgt Abschnitt 4.2.
3. Kennungen, Antworten und Ersatzfassungen beziehen sich auf das bezeichnete Gespräch. Eine Nachricht kann weder sich selbst beantworten noch sich selbst ersetzen.
4. Quelle, Informationsart und Bezug müssen die konkrete Angabe tragen. Deklarationen setzen eine ausdrückliche Mitteilung voraus. Ein Schema kann die Herkunft, eine Einwilligung oder den Wahrheitsgehalt eines Freitextes nicht feststellen.
5. Für jeden angegebenen Kanal gelten die inhaltlichen Pflichten aus Abschnitt 4.4. Eine Strukturprüfung kann weder die Vollständigkeit der Erfassung noch die Ursache einer gemeldeten Lücke bestätigen.
6. Für freiwillige Auskünfte über Absicht, Interpretation oder Empfinden gelten der Kerntext und die Nachrichtengrenzen aus Abschnitt 4.5. Das Schema prüft die Struktur einer einzelnen Nachricht. Ob eine Person die Auskunft bewusst gegeben hat und ob sie getrennt übermittelt wurde, ergibt sich aus dem Austauschkontext.

## 10. Datenschutz und mögliche Nutzung

Schon eine textförmige Nachricht kann Stimmeigenschaften, sichtbare Merkmale, Beziehungen, Orte und Angaben über Umstehende offenlegen. Ein Anzeigename, eine Modellkennung oder die Kombination mehrerer Signale kann eine Person wiedererkennbar machen. Ein Gesprächspseudonym und das Weglassen entbehrlicher Dimensionen verringern die übertragenen Identitätsmerkmale.

Für eine Anwendung sind der konkrete Empfänger, der Zweck der Übermittlung und die dafür freigegebenen Kanäle entscheidend. Ein Mikrofon kann beispielsweise für ein Transkript freigegeben sein, während Angaben zu Stimme oder Umgebungsgeräuschen außerhalb dieser Freigabe liegen. Ein bekannter Kameraausfall lässt sich als technisches Signal mitteilen, ohne ein Bild oder Angaben über Umstehende anzuhängen. Empfänger-ID und Quellenkennung dienen der Zuordnung. Authentisierung, Transportverschlüsselung und Zugriffsrechte sind Aufgaben der jeweiligen Anwendung.

Die Grenze des Austauschformats in Abschnitt 4.5 betrifft direkte Auskünfte über Absichten, Interpretationen und Empfindungen. Übermittelte Ausdruckssignale können auch ohne eine solche Auskunft Hinweise geben. Ob eine Anwendung externe Dienste einbindet, welche Daten diese erhalten und welche Aufbewahrung vereinbart ist, ergibt sich aus dem konkreten Einsatz. UHCP selbst erteilt keine Erlaubnis zur Erfassung, Weitergabe oder Speicherung personenbezogener Informationen.

Ein Android-Assistent, eine Textoberfläche oder ein Avatar kann dieselbe Nachricht nutzen. Eine kompakte Ansicht für ein Sprachmodell ist eine optionale, anwendungsspezifische Darstellung. Für den Austausch nach Draft 0.3 ist allein das in diesem Dokument beschriebene Communication JSON maßgeblich.

## Lizenz

Der Text dieses Dokuments steht unter [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Die gekennzeichneten JSON-Blöcke stehen unter [MPL 2.0](https://www.mozilla.org/MPL/2.0/). Für die Namensnennung verwende **Universal Human Cognition Project (UHCP)**.
