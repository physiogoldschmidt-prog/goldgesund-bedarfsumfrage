# Goldgesund – Bedarfs-Umfrage

Kurze Umfrage-Seite ("Was brauchst du gerade wirklich?"), die Antworten per E-Mail an dich schickt.

## Damit die E-Mails ankommen (einmalig einrichten)

1. Auf [netlify.com](https://netlify.com) einloggen → "Add new site" → "Import from Git" → dieses Repository auswählen.
2. Unter den Website-Einstellungen bei Netlify ("Environment variables") drei Werte eintragen:
   - `BREVO_API_KEY` → dein Brevo-API-Schlüssel
   - `BREVO_SENDER_EMAIL` → die E-Mail-Adresse, die in Brevo als Absender bestätigt ist
   - `TO_EMAIL` → die Adresse, an die die Umfrage-Antworten gehen sollen (z. B. physiogoldschmidt@gmail.com)
3. Site neu deployen lassen — danach kommt bei jeder ausgefüllten Umfrage automatisch eine E-Mail bei dir an.

Bis dahin läuft die Seite optisch, aber der Versand funktioniert erst nach diesem letzten Schritt.
