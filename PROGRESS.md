# บันทึกความคืบหน้า: เว็บพอร์ตโฟลิโอ

ไฟล์นี้บอกว่าทำอะไรไปแล้ว ตอนนี้อยู่ตรงไหน และเหลืออะไร แก้ได้ตามใจ ถ้า Claude ทำอะไรเพิ่ม จะอัปเดตที่นี่ทุกครั้ง

- เว็บ: https://than-tw1.github.io/personalweb_project/
- แบบที่เลือก (แบบ F, เลือก 20 ธ.ค.): https://claude.ai/artifact/KkgZW9s5hRzf5G7XiYx1g7#artboard-Carousel
- แผนทั้งหมด: https://claude.ai/artifact/4cK73WcLcGY59icQ7GpMtS
- สรุป HTML: https://claude.ai/artifact/2UuMaW2txLyAaaT4Lxrj7Z
- สรุป CSS: https://claude.ai/artifact/U5cxCgnLn2qyzC5FgyveMM

## เปลี่ยนแผนเป็นแบบ F (20 ธ.ค.)

แบบ F = แบบ E ทุกอย่าง แต่เปลี่ยน 5 จุด:
1. work กับ projects รวมเป็น section เดียว "Work & projects"
2. งานแต่ละชิ้นเป็นการ์ดเรียงแถวเดียว เลื่อนแนวนอน มีปุ่ม ← → (โปร่งแสง ไม่มีขอบ) กับจุดบอกตำแหน่ง
   - **(เพิ่ม 20 ธ.ค.) การ์ดกระจกฝ้า:** ใบกลางชัด ลอยขึ้นมีเงา ใบข้างย่อลงและอยู่หลังกระจกฝ้า เลื่อนมาแล้วเด้งขึ้นเด่น กดใบข้างเพื่อเลื่อนมาได้ ตัวอย่าง: https://claude.ai/artifact/MTb9fhKWTKjDv2nHLt2qYE
3. การ์ดที่มี repo มีปุ่ม `github ↗` (ตอนนี้มีแค่ This website)
4. ทาสก์บาร์เหลือ 3 แท็บ (about, work, contact) กดแล้วเลื่อนแบบค่อยๆ เร่งความเร็ว
5. มุมขวาบนมีปุ่ม ☰ กดแล้วมีเมนูเล็กเลื่อนลงมา (ลิงก์ไปแต่ละส่วน + github + email)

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

- [ ] **ใหม่ (แบบ F):** รวม `#work` กับ `#my-projects` เป็น `section id="work"` เดียว หัวข้อ "Work & projects" ย้าย article ทั้งหมดมาไว้ใน div เดียวกัน แล้วลบลิงก์ My Projects ออกจากทาสก์บาร์ (ตาของ Nathan)
- [ ] **ใหม่:** ตอบ Claude ว่า `xau-trading-bot` คือโปรเจกต์อะไร และ repo ของ Gem Sort Bot / Market IDS เป็น private หรือยังไม่มี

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
- [ ] รอบ 6: ทาสก์บาร์ติดด้านล่าง (sticky) แต่งให้เหมือนแบบ E + `scroll-behavior: smooth` ชั่วคราว
- [ ] รอบ 7: **(เปลี่ยน)** การ์ดแถวเลื่อนแนวนอนด้วย CSS ล้วน (`display: flex`, `overflow-x: auto`, `scroll-snap-align: center`, padding ซ้ายขวาให้ใบแรก/ใบสุดท้ายอยู่กลางได้) + ปุ่ม github บนการ์ด + **เตรียมสไตล์กระจกฝ้า** 2 สถานะ: `.card` (ย่อ, จาง, `::after` + `backdrop-filter: blur`) กับ `.card.on` (เต็มขนาด, ลอยขึ้น, เงา) และ `transition` แบบเด้ง
- [ ] รอบ 8: contact และ footer
- [ ] รอบ 9: มือถือ
- [ ] รอบ 10: เก็บรายละเอียดและขึ้นเว็บ
- [ ] รอบ 11: JavaScript แรก: นาฬิกา + แท็บที่เลือกอยู่
- [ ] รอบ 12: **(ใหม่)** JavaScript คลิก: หาว่าการ์ดใบไหนอยู่กลางตอนเลื่อนแล้วใส่ class `on` (กระจกฝ้า), กดใบข้างเพื่อเลื่อนมา, ปุ่ม ← → และจุดของการ์ด, เมนู ☰ เปิด/ปิด, เลื่อนหน้าแบบค่อยๆ เร่ง (easing) แทน smooth ของ CSS

## เฟส 2-3 (ทีหลัง, เลขรอบเลื่อนไป 1)

- [ ] ป๊อปอัพตอนเลื่อน
- [ ] คำพูดโผล่ตามเมาส์บนรูป
- [ ] กังหันรวมผลงาน

## วิธีทำงานร่วมกัน

- Claude แก้ไฟล์ได้ทั้งในเครื่อง (`C:\personalweb`) และ push ขึ้น GitHub ได้เอง
- ถ้า Claude push ขึ้น GitHub ก่อน ให้รัน `git pull` ในเครื่องก่อนเริ่มแก้ทุกครั้ง ไม่งั้นจะชนกัน
