# Finanzplaner 5.0

Dein Monatsbudget, deine Sparraten und dein Notgroschen an einem Ort. Version 5.0 gliedert die Oberfläche in Schwarz und Weiß durch Abstände und kurze Überschriften. Bearbeitungsdialoge sind kompakter, Details lassen sich aufklappen. Deine Planung bleibt im Browser. Der Finanzplaner führt keine Zahlungen aus.

**[App öffnen →](https://aaronskii.github.io/vermoegensaufbau/)**

## Update

1. In der bisherigen App über **••• → Sicherung exportieren** eine Sicherung erstellen.
2. ZIP entpacken. Den vollständigen Inhalt des Ordners `vermoegensaufbau` an derselben Stelle veröffentlichen wie die bisherige App; `index.html` bleibt auf der bisherigen Ebene.
3. App online öffnen, **Update laden** wählen und auf **Offline bereit** warten. Unten steht **Version 5.0**.

Die bisherige Website-Adresse und App-Installation beibehalten. So nutzt die App den vorhandenen Plan, die PIN, die Passkey-Verknüpfung und die Designwahl weiter. Bei einem Geräte- oder Adresswechsel die Sicherung importieren und den App-Schutz neu einrichten.

## Bedienung

| Bereich | Was du dort findest |
| --- | --- |
| **Übersicht** | Monatsbudget, vier Budgets, freien Betrag und Hinweise zum Ausgleich. |
| **Plan** | Unter **Alltag** Einnahmen und Ausgaben; unter **ETF & Anlagen** Depot, Sparrate und weitere Anlagen; unter **Altersvorsorge** Eigenbeitrag und Kinderzulage. |
| **Konten** | Monatsbeträge für die Verteilung sowie Konten und Zuordnungen. |
| **Polster** | Stand und Ziel des Notgroschens, Safety-Verteilung und automatische Fortschreibung. |

Beim ersten Start erscheinen markierte Beispieldaten. Unter **Weitere Optionen** kannst du mit eigenen Daten starten oder das Design wechseln.

## Wie die Planung rechnet

- **Budgets:** 50 % Essentials, 15 % Safety, 10 % Lifestyle und 25 % Wealth. Essentials und Wealth können sich ausgleichen; ein Hinweis unter den vier Budgets zeigt Ausgleich oder Unterdeckung. Der freie Betrag oben zählt den Rest aus Essentials und Wealth. Safety und Lifestyle bleiben reserviert.
- **Ausgaben:** Den Betrag für den gewählten Zahlungsrhythmus eintragen, beispielsweise 600 € jährlich. Die App rechnet ihn auf den Monat um. Bei geteilten Kosten den vollen Betrag eintragen; die App berücksichtigt deine Hälfte. Ratenkäufe in Essentials oder Lifestyle brauchen Monatsrate, ersten Monat und Laufzeit.
- **Konten:** Standardkonten gelten pro Budget. Ausgaben und Sparraten können abweichend zugeordnet werden. Bei einer Kontolöschung wechseln die Zuordnungen zum gewählten Ersatzkonto. Die Verteilung plant neue Monatsbeträge ausgehend vom Girokonto; sie verrechnet keine tatsächlichen Kontostände.
- **Notgroschen:** Das Ziel entspricht 3, 5 oder 7 monatlichen Nettoeinkommen. Nach dem Zielmonat kann der Safety-Beitrag zu Wealth und Lifestyle wechseln. Die Einstellung zur früheren Verteilung bleibt verfügbar.
- **ETF-Balancer:** Zielgewichte müssen 100 % ergeben. Die Summe der eingetragenen ETF-Werte muss dem Depotwert entsprechen. Der Balancer schlägt vor, wie du die nächste Sparrate verteilen kannst, um dich den Zielgewichten ohne Verkäufe zu nähern.
- **Altersvorsorge:** Monatsrate und gegebenenfalls das letzte Förderjahr je Kind eintragen. Grund- und Kinderzulage werden für ein volles Beitragsjahr bei angenommener unmittelbarer Förderberechtigung geschätzt. Nur dein Eigenbeitrag zählt zum Wealth-Budget; die Anzeige prüft keinen Förderanspruch.
- **Fortschreibung:** ETF und Notgroschen lassen sich am 2. oder 16. automatisch fortschreiben. Wähle den ersten Monat so, dass keine bereits im Stand enthaltenen Beiträge erneut hinzukommen. Fällige Monate werden beim nächsten Öffnen nachgeholt.

## Daten, Schutz und Offline-Nutzung

- Über **Weitere Optionen** kannst du Sicherungen exportieren und importieren. Ein Import ersetzt den Plan erst nach Bestätigung. Das Passwort einer verschlüsselten Sicherung ist von der App-PIN unabhängig. Unverschlüsselte JSON-Dateien enthalten deinen Plan im Klartext und gehören nicht in das öffentliche Repository.
- **Weitere Optionen → App-Schutz** öffnet die PIN- und Passkey-Einstellungen. Sichere den Wiederherstellungscode außerhalb der App. Details: [SICHERHEIT.md](SICHERHEIT.md).
- Auf dem iPhone die HTTPS-Adresse in Safari öffnen, **Teilen → Zum Home-Bildschirm** wählen und die installierte App einmal online öffnen. Warte auf **Offline bereit**. Safari und die installierte App können getrennte Speicher verwenden; importiere die Sicherung bei Bedarf direkt in der installierten App. Offline-Nutzung ersetzt keine Sicherung.

Installation und Update: [ANLEITUNG.txt](ANLEITUNG.txt) · Versionsverlauf: [CHANGELOG.md](CHANGELOG.md) · Prüfstand: [PRUEFUNG.md](PRUEFUNG.md) · Symbol-Lizenz: [LICENSE-icons.txt](LICENSE-icons.txt).
