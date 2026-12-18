# บันทึกความคืบหน้า: เว็บพอร์ตโฟลิโอ

ไฟล์นี้บอกว่าทำอะไรไปแล้ว ตอนนี้อยู่ตรงไหน และเหลืออะไร แก้ได้ตามใจ ถ้า Claude ทำอะไรเพิ่ม จะอัปเดตที่นี่ทุกครั้ง

- เว็บ: https://than-tw1.github.io/personalweb_project/
- แบบที่เลือก (แบบ E): https://claude.ai/artifact/KkgZW9s5hRzf5G7XiYx1g7
- แผนทั้งหมด: https://claude.ai/artifact/4cK73WcLcGY59icQ7GpMtS
- สรุป HTML: https://claude.ai/artifact/2UuMaW2txLyAaaT4Lxrj7Z
- สรุป CSS: https://claude.ai/artifact/U5cxCgnLn2qyzC5FgyveMM

## ตอนนี้อยู่ตรงไหน

**รอบ 3: สีและฟอนต์** (เกือบเสร็จ เหลือทาสก์บาร์)

## ทำไปแล้ว

### รอบ 1: ตั้งค่าและขึ้นเว็บ (17 ธ.ค.)
- [x] clone repo ลงเครื่องที่ `C:\personalweb`
- [x] สร้าง `index.html` หน้าแรก แล้ว push ขึ้น GitHub
- [x] เปิด GitHub Pages (branch `main`, โฟลเดอร์ root)

### รอบ 2: โครง HTML (17 ธ.ค.)
- [x] `header` มีชื่อเป็น `h1`
- [x] `main` แบ่งเป็น section: รูป, about-me, work, my-projects, contact
- [x] หัวข้อเรียงลำดับถูก h1 → h2 → h3
- [x] work และ projects แยกเป็น `article` มีชื่อ `h3`
- [x] contact มีลิงก์ GitHub และอีเมล (`mailto:`)
- [x] ทาสก์บาร์เป็น `nav` + `ul` อยู่นอก `main` ลิงก์ไปแต่ละ section ด้วย `#id`

### รอบ 3: สีและฟอนต์ (18 ธ.ค.)
- [x] สร้าง `style.css` และเชื่อมใน `<head>` (Nathan)
- [x] แบบฝึก rule แรก: พื้นหลัง, สี h1 (Nathan)
- [x] ตั้งสีแบบ E ใน `:root`: เบจ `#EDE6DA`, การ์ด `#E4DBCC`, ตัวอักษร `#1F1C18`, จาง `#6B6259`, เน้น `#8A4B2A` (Claude)
- [x] ฟอนต์ Inter Tight + JetBrains Mono ผ่าน `@import` (Claude)
- [x] `class="card"` ให้ article ใน work/projects และแต่งเป็นการ์ดมุมมน (Claude)

## ค้างอยู่ (ทำเมื่อไหร่ก็ได้)

- [ ] ทาสก์บาร์: `nav ul` เรียงแนวนอน, มีช่องห่าง, ไม่มีจุด, ฟอนต์ JetBrains Mono (ตาของ Nathan)
- [ ] `image` ในโฟลเดอร์เป็นไฟล์ว่าง ลบทิ้ง แล้วสร้างโฟลเดอร์ `images/` แทน
- [ ] ใส่รูปจริงใน `images/` (ชื่อตัวเล็ก ไม่มีเว้นวรรค, .jpg, ไม่เกิน ~500 KB) แล้วแก้ `src` และ `alt`
- [ ] ลิงก์ไป repo ของแต่ละโปรเจกต์ใต้คำอธิบาย
- [ ] เปลี่ยนอีเมลจาก `example.com` เป็นอีเมลจริงที่อยากโชว์
- [ ] แก้คำผิดและเกลาภาษาอังกฤษ (builde, understaning, ssemester, mannual, th enews)
- [ ] about ไม่ต้องครอบ `article` (ไม่บังคับ)

## รอบถัดไป (เฟส 1)

- [ ] รอบ 4: จัดระยะและความกว้างหน้า (container, spacing)
- [ ] รอบ 5: รูปเต็มจอ (hero)
- [ ] รอบ 6: ทาสก์บาร์ติดด้านล่าง (sticky) แต่งให้เหมือนแบบ E
- [ ] รอบ 7: การ์ด grid
- [ ] รอบ 8: contact และ footer
- [ ] รอบ 9: มือถือ
- [ ] รอบ 10: เก็บรายละเอียดและขึ้นเว็บ
- [ ] รอบ 11: JavaScript แรก: นาฬิกา + แท็บที่เลือกอยู่

## เฟส 2-3 (ทีหลัง)

- [ ] ป๊อปอัพตอนเลื่อน
- [ ] คำพูดโผล่ตามเมาส์บนรูป
- [ ] กังหันรวมผลงาน

## วิธีทำงานร่วมกัน

- Claude แก้ไฟล์ได้ทั้งในเครื่อง (`C:\personalweb`) และ push ขึ้น GitHub ได้เอง
- ถ้า Claude push ขึ้น GitHub ก่อน ให้รัน `git pull` ในเครื่องก่อนเริ่มแก้ทุกครั้ง ไม่งั้นจะชนกัน
