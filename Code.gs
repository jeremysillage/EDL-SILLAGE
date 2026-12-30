// Relais Sillage : reçoit la fiche (PDF) envoyée par l'application et la transmet par mail.
var DESTINATAIRE = 'contact.hth@sillage.bzh';

function doPost(e) {
  try {
    var d = JSON.parse(e.postData.contents);
    if (!d.pdf || String(d.subject || '').indexOf('Fiche de liaison') !== 0) throw new Error('requête invalide');
    var nom = String(d.filename || 'Fiche_liaison.pdf').replace(/[^\w.\-]/g, '_');
    var pdf = Utilities.newBlob(Utilities.base64Decode(d.pdf), 'application/pdf', nom);
    MailApp.sendEmail({
      to: DESTINATAIRE,
      subject: String(d.subject).slice(0, 200),
      body: String(d.text || '').slice(0, 5000),
      attachments: [pdf]
    });
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false })).setMimeType(ContentService.MimeType.JSON);
  }
}
