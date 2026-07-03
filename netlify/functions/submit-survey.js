exports.handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  let data;
  try {
    data = JSON.parse(event.body);
  } catch (e) {
    return { statusCode: 400, body: 'Invalid JSON' };
  }

  const label = {
    topic: 'Thema',
    intensity: 'Intensität (1-5)',
    tried: 'Bisher versucht',
    format: 'Gewünschtes Format',
    blocker: 'Blockade',
    budget: 'Budget',
    email: 'E-Mail',
    submitted_at: 'Eingereicht am'
  };

  const rows = Object.entries(data)
    .filter(([key]) => label[key])
    .map(([key, value]) => {
      const display = Array.isArray(value) ? value.join(', ') : (value || '–');
      return `<tr><td style="padding:4px 12px 4px 0;color:#666;">${label[key]}</td><td style="padding:4px 0;"><b>${display}</b></td></tr>`;
    })
    .join('');

  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'accept': 'application/json',
        'content-type': 'application/json',
        'api-key': process.env.BREVO_API_KEY
      },
      body: JSON.stringify({
        sender: { email: process.env.BREVO_SENDER_EMAIL, name: 'Goldgesund Umfrage' },
        to: [{ email: process.env.TO_EMAIL || 'physiogoldschmidt@gmail.com' }],
        subject: 'Neue Antwort: Bedarfs-Umfrage',
        htmlContent: `<table>${rows}</table>`
      })
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error('Brevo error:', errText);
      return { statusCode: 502, body: 'E-Mail-Versand fehlgeschlagen' };
    }

    return { statusCode: 200, body: 'OK' };
  } catch (e) {
    console.error(e);
    return { statusCode: 500, body: 'Serverfehler' };
  }
};
