// Tạo tại script.google.com bằng tài khoản lemiebeauty1610@gmail.com
const PIN = "DOI-MA-NAY"; // đổi thành mã riêng, dài ít nhất 6 ký tự

function doPost(e) {
  const d = JSON.parse(e.postData.contents);
  const out = t => ContentService.createTextOutput(t);
  if (PIN === "DOI-MA-NAY") return out("Chưa đổi mã nhân viên trong script");
  if (d.pin !== PIN) return out("Sai mã nhân viên");
  if (!/^[^\s@,;]+@[^\s@,;]+\.[^\s@,;]+$/.test(d.to)) return out("Email không hợp lệ");
  MailApp.sendEmail({ to: d.to, subject: String(d.subject), body: String(d.text), name: "LeMie Beauty & Spa" });
  return out("OK");
}
