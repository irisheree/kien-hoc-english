// Google Apps Script — Đồng bộ tiến độ Kiến Học English (lưu 1 tệp JSON trên Google Drive)
// Cách dùng:
// 1. Vào https://script.google.com -> Dự án mới (New project), đặt tên "Kien Hoc English Sync"
// 2. Xóa toàn bộ mã cũ, dán toàn bộ đoạn mã này vào và bấm Lưu (Ctrl+S)
// 3. Bấm Triển khai (Deploy) -> Tùy chọn triển khai mới (New deployment) -> Loại: Ứng dụng web (Web app)
//    - Thực thi dưới dạng (Execute as): Tôi (Me)
//    - Ai có quyền truy cập (Who has access): Bất kỳ ai (Anyone)
// 4. Bấm Triển khai, cấp quyền Drive, rồi sao chép URL Web App (kết thúc bằng /exec)

var FILE_NAME = 'kien-hoc-english-tien-do.json';

function getDataFile_(createIfMissing) {
  var files = DriveApp.getFilesByName(FILE_NAME);
  if (files.hasNext()) return files.next();
  if (!createIfMissing) return null;
  return DriveApp.createFile(FILE_NAME, '{}', MimeType.PLAIN_TEXT);
}

function doPost(e) {
  try {
    var raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    var data = JSON.parse(raw);
    if (data && data.loai === 'tien-do-en') {
      var payload = {
        co: true,
        luc: data.luc || new Date().toISOString(),
        may: data.may || '',
        ghiChu: data.ghiChu || '',
        du: data.du || {}
      };
      getDataFile_(true).setContent(JSON.stringify(payload));
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ ok: false, loi: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    var lay = e && e.parameter ? e.parameter.lay : '';
    if (lay === 'tien-do-en') {
      var f = getDataFile_(false);
      if (!f) {
        return ContentService.createTextOutput(JSON.stringify({ co: false }))
          .setMimeType(ContentService.MimeType.JSON);
      }
      var text = f.getBlob().getDataAsString('UTF-8') || '{"co":false}';
      return ContentService.createTextOutput(text)
        .setMimeType(ContentService.MimeType.JSON);
    }
    return ContentService.createTextOutput(JSON.stringify({ ok: true, app: 'kien-hoc-english' }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ co: false, loi: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
