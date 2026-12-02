const SALES_SHEET = "Ventas";
const SALES_HEADERS = [
  "Fecha", "Estado", "Cliente", "Teléfono", "ID", "Modelo", "Armazón",
  "Marca", "Color", "Precio", "Notas", "OD Esfera", "OD Cilindro",
  "OD Eje", "OD Adición", "OI Esfera", "OI Cilindro", "OI Eje",
  "OI Adición", "DP", "Altura", "Observaciones graduación",
];

function doPost(event) {
  const payload = JSON.parse(event.postData.contents);
  const token = PropertiesService.getScriptProperties().getProperty("VENTAS_TOKEN");
  if (!token || payload.token !== token) return json({ ok: false });

  const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = spreadsheet.getSheetByName(SALES_SHEET) || spreadsheet.insertSheet(SALES_SHEET);
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(SALES_HEADERS);
    sheet.setFrozenRows(1);
  } else {
    const currentColumns = sheet.getLastColumn();
    if (currentColumns < SALES_HEADERS.length) {
      sheet.getRange(1, currentColumns + 1, 1, SALES_HEADERS.length - currentColumns)
        .setValues([SALES_HEADERS.slice(currentColumns)]);
    }
  }

  sheet.appendRow([
    new Date(payload.timestamp), payload.status, payload.customerName, payload.phone,
    payload.id, payload.model, payload.name, payload.brand, payload.color,
    payload.price, payload.notes, payload.odSphere, payload.odCylinder,
    payload.odAxis, payload.odAddition, payload.oiSphere, payload.oiCylinder,
    payload.oiAxis, payload.oiAddition, payload.pupilDistance, payload.segmentHeight,
    payload.prescriptionNotes,
  ]);
  return json({ ok: true });
}

function json(data) {
  return ContentService.createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
