console.log("เชื่อมไฟล์ JavaScript สำเร็จ");

// 1. ทดสอบการเชื่อมไฟล์
console.log("เชื่อมไฟล์ JavaScript สำเร็จ");

// 2. ประกาศตัวแปรเก็บข้อมูลส่วนตัว (จุดตรวจ TA ที่ 1)
const fullName = "ยศพงศ์ ร่วมใจ";
const favoriteSubjects = ["HTML", "CSS", "JavaScript"];
let yearsOfStudy = 1;

console.log(`ฉันชื่อ ${fullName} กำลังศึกษาปีที่ ${yearsOfStudy}`);

// 3. ฟังก์ชันคำนวณเกรดจากคะแนน (จุดตรวจ TA ที่ 2)
function getGrade(score) {
  if (score >= 80) {
    return "A";
  } else if (score >= 70) {
    return "B";
  } else if (score >= 60) {
    return "C";
  } else {
    return "F";
  }
}

console.log(getGrade(95)); // A
console.log(getGrade(65)); // C
console.log(getGrade(40)); // F
console.log(getGrade(88)); // A
console.log(getGrade(72)); // B

// ตรวจตัวเองที่ค่าขอบ (ต้องได้ true ทั้ง 6 บรรทัด)
console.log(getGrade(80) === "A");
console.log(getGrade(79) === "B");
console.log(getGrade(70) === "B");
console.log(getGrade(69) === "C");
console.log(getGrade(60) === "C");
console.log(getGrade(59) === "F");

// 4. วนซ้ำแสดงรายวิชาที่สนใจด้วย for loop
for (let i = 0; i < favoriteSubjects.length; i++) {
  console.log(`อันดับที่ ${i + 1}: ${favoriteSubjects[i]}`);
}