function doGet(e) {
  var sheetParam = e.parameter.sheet;
  var ss = SpreadsheetApp.getActiveSpreadsheet();

  if (sheetParam === 'debug') {
    var sheet = ss.getSheetByName('รายละเอียดยอดใช้งาน Credit Terms');
    if (!sheet) return createJSONOutput({ error: 'ไม่เจอ sheet' });
    var rows = sheet.getDataRange().getValues().slice(0, 5);
    var result = rows.map(function (r) {
      return { col0: String(r[0]), type: typeof r[0], isDate: r[0] instanceof Date, col1: String(r[1]) };
    });
    return createJSONOutput(result);
  }

  var sheetName = (sheetParam === 'credit') ? 'รายละเอียดยอดใช้งาน Credit Terms' : 'Payment Summary';
  var sheet = ss.getSheetByName(sheetName);
  if (!sheet) return createJSONOutput({ error: 'ไม่พบ Sheet: ' + sheetName });

  return (sheetParam === 'credit') ? getCreditData(sheet) : getPaymentData(sheet);
}

function getPaymentData(sheet) {
  var allData = sheet.getDataRange().getValues();
  var json = [];

  for (var i = 0; i < allData.length; i++) {
    var row = allData[i];
    var dateVal = row[0];

    // ข้าม rows ที่ไม่ใช่ข้อมูล
    if (!dateVal || !(dateVal instanceof Date)) continue;

    var d = new Date(dateVal);
    d.setHours(0, 0, 0, 0);

    json.push({
      date:            Utilities.formatDate(d, 'Asia/Bangkok', 'MM/dd/yyyy'),
      pre:             parseNum(row[1]),
      post:            parseNum(row[2]),
      cutdown:         parseNum(row[3]),
      reply:           parseNum(row[4]),
      qr_code:         parseNum(row[5]),
      credit_card:     parseNum(row[6]),
      total_qr_credit: parseNum(row[7]),
      credit_terms:    parseNum(row[8]),
      grand_total:     parseNum(row[9])
    });
  }

  return createJSONOutput(json);
}

function getCreditData(sheet) {
  var allData = sheet.getDataRange().getValues();
  var json = [];
  var lastDate = null;

  for (var i = 0; i < allData.length; i++) {
    var row = allData[i];

    // อัปเดต lastDate ถ้า col 1 เป็น Date
    if (row[1] instanceof Date) {
      lastDate = row[1];
    }

    if (!lastDate) continue;

    // ต้องมี agency ใน col 2
    var agency = String(row[2] || '').trim();
    if (!agency) continue;
    if (/total|summary|รวม|ยอดรวม|since|date/i.test(agency)) continue;

    var d = new Date(lastDate);
    d.setHours(0, 0, 0, 0);

    json.push({
      date:    Utilities.formatDate(d, 'Asia/Bangkok', 'MM/dd/yyyy'),
      agency:  agency,
      pre:     parseNum(row[3]),
      post:    parseNum(row[4]),
      cutdown: parseNum(row[5]),
      amount:  parseNum(row[6])
    });
  }

  return createJSONOutput(json);
}

function parseNum(val) {
  if (!val) return 0;
  var n = parseFloat(String(val).replace(/,/g, ''));
  return isNaN(n) ? 0 : n;
}

function createJSONOutput(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}
