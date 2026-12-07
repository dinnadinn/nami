const myEmail = "burin.panch@dome.tu.ac.th"; // อีเมลที่จะรับคำตอบ

const form = document.querySelector("#replyForm");
const answer = document.querySelector("#answer");
const replies = document.querySelector("#replies");

form.addEventListener("submit", function (event) {
  event.preventDefault(); // ไม่ให้หน้าเว็บรีเฟรชตอนกดส่ง

  const text = answer.value;

  // แสดงคำตอบบนหน้าเว็บ
  const li = document.createElement("li");
  li.textContent = text; // ใช้ textContent เพื่อความปลอดภัย
  replies.append(li);

  // เปิดแอปอีเมลพร้อมเขียนหัวเรื่องและข้อความไว้ให้แล้ว
  const subject = encodeURIComponent("นามิตอบแล้ว");
  const body = encodeURIComponent(text);
  location.href = `mailto:${myEmail}?subject=${subject}&body=${body}`;

  answer.value = ""; // ล้างช่องพิมพ์
});
