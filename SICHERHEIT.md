# App-Schutz in Finanzplaner 5.0

Der App-Schutz verschlüsselt deinen lokalen Plan im Browser. Er ist freiwillig und braucht kein Benutzerkonto. Version 5.0 behält Speicherschlüssel, Tresor, Sicherungsformat und Passkey-Verknüpfung bei. Das Update unter derselben Website-Adresse verwendet den vorhandenen Schutz weiter.

## PIN, Wiederherstellung und Face ID

1. Über **Weitere Optionen → App-Schutz** eine PIN aus **genau sechs Ziffern** festlegen, wiederholen und den Wiederherstellungscode sicher außerhalb der App speichern.
2. Nach der Bestätigung **Schutz aktivieren** wählen. Bereits gespeicherte Browserdaten werden verschlüsselt übernommen.
3. Optional einen Passkey einrichten und seine Verknüpfung bestätigen. Browser und Passwortmanager müssen Passkey-Verschlüsselung (WebAuthn PRF) unterstützen. Das Gerät entscheidet, ob es Face ID oder beispielsweise den Gerätecode verwendet.

Die App sperrt beim Verlassen und bietet im Schutzmenü eine manuelle Sperre. Formulare vorher speichern. Bei verknüpftem Passkey versucht die App beim Öffnen, den Tresor automatisch zu entsperren. Bei Fehler oder Abbruch bleibt die PIN verfügbar. Offline ist die PIN die verlässliche Alternative zur geräteabhängigen Passkey-Abfrage, sobald alle App-Dateien offline verfügbar sind.

Wer den Wiederherstellungscode hat, kann eine neue PIN setzen. Ohne PIN, verfügbaren Passkey oder Code lässt sich der lokale Tresor nicht wiederherstellen. Der Code bleibt nach einem PIN-Wechsel gültig. Beim Ausschalten des Schutzes liegt der Plan wieder unverschlüsselt im Browser.

## Sicherungen und Gerätewechsel

Eine verschlüsselte Sicherung benötigt ein eigenes Passwort mit **mindestens zwölf Zeichen**. Die App-PIN oder der Wiederherstellungscode können es nicht ersetzen. Eine unverschlüsselte JSON-Datei legt den Plan im Klartext offen, auch wenn für die App eine PIN eingerichtet ist. Persönliche Sicherungen niemals veröffentlichen.

Der Export enthält Plan und Einstellungen, keine PIN, keinen Wiederherstellungscode und keine Passkey-Verknüpfung. Der Import ersetzt den Plan nach Bestätigung und behält den Schutz des Zielbrowsers bei. Auf einem neuen Gerät oder unter einer anderen Adresse den Schutz separat einrichten. App-Daten werden nicht automatisch zwischen Geräten synchronisiert.

## Technische Grenzen

Der Browser verschlüsselt den Plan mit AES-256-GCM. Separate Schlüsselhüllen ermöglichen die Entsperrung mit PIN, Wiederherstellungscode und optionalem Passkey. Für die PIN nutzt die App PBKDF2-SHA-256. Beim Sperren entfernt die App die sichtbare Planung und überschreibt die von ihr gehaltenen Schlüsselbytes. Vollständiges Löschen von Kopien im Arbeitsspeicher kann JavaScript nicht garantieren. Die App speichert die Designwahl separat, um den Sperrbildschirm passend darzustellen.

Die sechsstellige PIN ist kein starkes Passwort. Die Wartezeit nach Fehlversuchen erschwert normale Eingaben, verhindert aber kein systematisches Ausprobieren an einer Kopie des Tresors. Manipulierte Website-Dateien, schädliche Erweiterungen oder ein kompromittiertes Gerät kann die App nicht absichern. Ein unabhängiges Sicherheitsaudit wurde nicht durchgeführt. Der vorliegende Prüfstand ist in [PRUEFUNG.md](PRUEFUNG.md) dokumentiert.
