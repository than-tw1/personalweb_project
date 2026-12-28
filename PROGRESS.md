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
   - **(เพิ่ม 20 ธ.ค.) การ์ดซูม:** ชี้เมาส์ที่ใบกลาง การ์ดซูมเข้า 8% แล้วสรุปเปลี่ยนเป็น Scope + My part/Role ในกรอบเดิม ปุ่ม github อยู่ที่เดิมตลอด มือถือใช้ปุ่ม `more ▾` ตัวอย่าง: https://claude.ai/artifact/PaKDJDwGeWTLAY3PbJecWL
   - **(เพิ่ม 20 ธ.ค.) การ์ดกระจกฝ้า:** ใบกลางชัด ลอยขึ้นมีเงา ใบข้างย่อลงและอยู่หลังกระจกฝ้า เลื่อนมาแล้วเด้งขึ้นเด่น กดใบข้างเพื่อเลื่อนมาได้ ตัวอย่าง: https://claude.ai/artifact/MTb9fhKWTKjDv2nHLt2qYE
3. การ์ดที่มี repo มีปุ่ม `github ↗` (ตอนนี้มีแค่ This website)
4. ทาสก์บาร์เหลือ 3 แท็บ (about, work, contact) กดแล้วเลื่อนแบบค่อยๆ เร่งความเร็ว
5. มุมขวาบนมีปุ่ม ☰ กดแล้วมีเมนูเล็กเลื่อนลงมา (ลิงก์ไปแต่ละส่วน + github + email)

## ตอนนี้อยู่ตรงไหน

**รอบ 7: การ์ด Work & projects** แบ่งเป็น 3 ขั้น: 7.1 แถวเลื่อนแนวนอน + ป้าย team + ปุ่ม github (เสร็จแล้ว, Nathan, 22 ธ.ค.), 7.2 กระจกฝ้า (เสร็จแล้ว, Nathan, 26 ธ.ค.), 7.3 การ์ดซูม (เสร็จแล้ว, Nathan เริ่ม Claude ทำต่อ, 26 ธ.ค.) 

**รอบ 8: contact และ footer** เสร็จแล้ว (Nathan, 26 ธ.ค.) **ปุ่มเลื่อนการ์ด ← →** เสร็จแล้ว (Nathan, 27 ธ.ค.) 

**รอบ 9: มือถือ** เสร็จแล้ว (Nathan, 28 ธ.ค.) **ต่อไป: พักฟีเจอร์ใหม่ แล้วเรียนพื้นฐานจากโค้ดของตัวเอง 6 บท**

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

### รอบ 3: สีและฟอนต์ (18–20 ธ.ค.)
- [x] สร้าง `style.css` และเชื่อมใน `<head>` (Nathan)
- [x] แบบฝึก rule แรก: พื้นหลัง, สี h1 (Nathan)
- [x] ตั้งสีแบบ E ใน `:root`: เบจ `#EDE6DA`, การ์ด `#E4DBCC`, ตัวอักษร `#1F1C18`, จาง `#6B6259`, เน้น `#8A4B2A` (Claude)
- [x] ฟอนต์ Inter Tight + JetBrains Mono ผ่าน `@import` (Claude)
- [x] `class="card"` ให้ article ใน work/projects และแต่งเป็นการ์ดมุมมน (Claude)

## ค้างอยู่ (ทำเมื่อไหร่ก็ได้)

- [x] **(แบบ F, Nathan, 20 ธ.ค.):** รวม `#work` กับ `#my-projects` เป็น `section id="work"` เดียว หัวข้อ "Work & projects" ย้าย article ทั้งหมดมาไว้ใน div เดียวกัน แล้วลบลิงก์ My Projects ออกจากทาสก์บาร์ (ตาของ Nathan)
- [ ] **ใหม่:** ตอบ Claude ว่า `xau-trading-bot` คือโปรเจกต์อะไร
- [ ] **ป้าย team (20 ธ.ค.):** งานที่ทำกับเพื่อนมีป้าย `●● team` ข้างป้าย Work/Project ตอนนี้คือ Gem Sort Bot และ Market IDS (ใส่ในแบบ F แล้ว ทำจริงในรอบ 7 ด้วย `<span class="tag team">`)
- [ ] **ผลงานเดี่ยวในอนาคต:** Nathan จะทำเครื่องมือติดตามตลาดของตัวเอง แล้วใช้เป็นผลงานหลักสาย quant (Market IDS ยังเก็บไว้เป็นงานทีม)
- [ ] Market IDS: ยังไม่ใส่ลิงก์ repo (ตัดสินใจ 22 ธ.ค.) ใช้คำอธิบายกับสโคปนี้แทน
  - สรุป: A crypto market monitor that compares live Binance trades with each coin's normal behaviour, then flags unusual activity.
  - Scope 1: Turns public trade data into numbers every 10 seconds
  - Scope 2: Scores each moment with rules, statistics and an AI model
  - Scope 3: Shows alerts on a web dashboard, with the reason for each one
  - My part: รอ Nathan บอกว่าทำส่วนไหน (ข้อมูล / ตรวจจับ / AI และวัดผล / dashboard และเอกสาร)
- [ ] **เนื้อหาการ์ดซูม:** Scope ใส่ครบ 3 ใบแล้ว ยังขาด My part ของ Gem Sort Bot และ Market IDS (รอ Nathan บอก)
- [ ] **Gem Sort Bot (ไม่มี repo, ตอบแล้ว 20 ธ.ค.):** การ์ดนี้ไม่มีปุ่ม github แต่ใส่แทนด้วย รูปผลงาน 1 รูป, ขอบเขตงาน 2-3 ข้อ, และรายการภาษา/ไลบรารี/ฮาร์ดแวร์ที่ใช้ (Nathan เตรียมรูปและข้อมูล)

- [x] ทาสก์บาร์: `nav ul` เรียงแนวนอน, มีช่องห่าง, ไม่มีจุด, ฟอนต์ JetBrains Mono (Nathan, 20 ธ.ค.)
- [x] ทาสก์บาร์: `nav a` สีเข้มไม่มีเส้นใต้ + `nav a:hover` สีส้ม (Claude, 20 ธ.ค.)
- [x] ลบไฟล์ว่าง `image` แล้วสร้างโฟลเดอร์ `images/` (Nathan, 22 ธ.ค.)
- [ ] เปลี่ยน `images/hero.jpg` จากรูปรถชั่วคราวเป็นรูปของตัวเอง ก่อนส่งเว็บให้คนอื่นดู (ใช้ชื่อไฟล์เดิม)
- [x] วางชื่อ (`header`) ทับบน hero
- [x] แก้คำใน contact: `Interest in` เป็น `Interested in`
- [x] มือถือ: ปุ่ม LinkedIn ตกบรรทัดใหม่แล้วติดกับปุ่มบน เพิ่ม `margin-bottom: 12px` ใน `#contact a`
- [ ] เปลี่ยนอีเมลจาก `example.com` เป็นอีเมลจริงที่อยากโชว์
- [ ] แก้คำผิดและเกลาภาษาอังกฤษ (builde, understaning, ssemester, mannual, th enews)
- [ ] about ไม่ต้องครอบ `article` (ไม่บังคับ)

## รอบถัดไป (เฟส 1)

- [x] รอบ 4: จัดระยะและความกว้างหน้า: `max-width: 960px` + `margin: auto` ให้ header/section/nav, `padding` 64px บนล่างของ section, margin ของ h2 (Nathan, 20 ธ.ค.)
- [x] รอบ 5: รูปเต็มจอ (hero): `images/hero.jpg` + ฟิล์มเบจ, คำคมกลางจอ, ประโยคใหญ่ล่างซ้าย (Nathan, 22 ธ.ค.)
- [x] ปุ่มติดต่อ: `:hover`, `:active`, `:focus-visible` (Nathan, 22 ธ.ค.)
- [x] วางชื่อทับบนรูป hero ด้วย `position: absolute` (Nathan, 22 ธ.ค.)
- [x] คำคมโผล่ตามเมาส์บนรูป: `clip-path` + `main.js` (JavaScript ตัวแรก, ย้ายมาจากเฟส 2) (Nathan, 22 ธ.ค.)
- [x] (Nathan, 22 ธ.ค.) รอบ 6: ทาสก์บาร์ติดด้านล่าง (sticky) แต่งให้เหมือนแบบ E + `scroll-behavior: smooth` ชั่วคราว
- [x] รอบ 7 (26 ธ.ค.): **(เปลี่ยน)** การ์ดแถวเลื่อนแนวนอนด้วย CSS ล้วน (`display: flex`, `overflow-x: auto`, `scroll-snap-align: center`, padding ซ้ายขวาให้ใบแรก/ใบสุดท้ายอยู่กลางได้) + ปุ่ม github บนการ์ด + **เตรียมสไตล์กระจกฝ้า** 2 สถานะ: `.card` (ย่อ, จาง, `::after` + `backdrop-filter: blur`) กับ `.card.on` (เต็มขนาด, ลอยขึ้น, เงา) และ `transition` แบบเด้ง + **การ์ดซูม** ด้วย CSS ล้วน: การ์ดสูงคงที่, ซ้อน `.sum` กับ `.more` ด้วย `position: absolute`, `.card.on:hover` ขยาย `scale(1.08)` และสลับ `opacity` ให้ปุ่ม github อยู่ใน `.foot` ที่ไม่ขยับ
- [x] รอบ 8: contact และ footer: กล่องสีเข้ม "LET'S TALK", ปุ่ม Email / GitHub / LinkedIn, footer, เอาประโยคใหญ่บนรูปออก (Nathan, 26 ธ.ค.)
- [x] **ปุ่มเลื่อนการ์ด ← →** + JavaScript ย้าย class `on` ไปใบที่อยู่กลาง (ย้ายมาจากรอบ 12) (Nathan, 27 ธ.ค.)
- [x] รอบ 9: มือถือ: ปุ่ม more บนการ์ด, เส้นขอบทาสก์บาร์, ลดช่องว่างกล่อง contact (Nathan, 28 ธ.ค.)

### เรียนพื้นฐานจากโค้ดของตัวเอง (เริ่ม 29 ธ.ค. ตามที่ Nathan ขอ)

ทุกบท: เข้าใจ 1 เรื่อง → อ่านโค้ดของตัวเอง → ทายผล → เขียนเอง → อธิบายกลับ
- [ ] บท 1: ประโยคของ CSS (เลือกใคร, แต่งอะไร, เท่าไหร่) และชื่อจาก HTML
- [ ] บท 2: กล่องและการจัดวาง (padding, margin, flex)
- [ ] บท 3: JavaScript: ค่าและชื่อ (const, let, ข้อความ, ตัวเลข)
- [ ] บท 4: JavaScript: function และ if
- [ ] บท 5: JavaScript: หา → รอฟัง → เปลี่ยน (querySelector, addEventListener, classList)
- [ ] บท 6: เขียนปุ่ม more ใหม่จากไฟล์เปล่าด้วยตัวเอง

### ฟีเจอร์ที่เหลือ (ทำต่อหลังบท 6 โดย Nathan เขียนเอง)

- [ ] รอบ 10: เก็บรายละเอียดและขึ้นเว็บ
- [ ] รอบ 11: JavaScript แรก: นาฬิกา + แท็บที่เลือกอยู่
- [ ] รอบ 12: **(ใหม่)** JavaScript คลิก: กดใบข้างเพื่อเลื่อนมา, จุดบอกตำแหน่งของการ์ด, เมนู ☰ เปิด/ปิด, เลื่อนหน้าแบบค่อยๆ เร่ง (easing) แทน smooth ของ CSS

## เฟส 2-3 (ทีหลัง, เลขรอบเลื่อนไป 1)

- [ ] ป๊อปอัพตอนเลื่อน
- [ ] กังหันรวมผลงาน

## ไอเดียที่พักไว้

- **พื้นหลังหน้าแรกแบบกราฟเทรดเคลื่อนไหว** (26 ธ.ค.) ตอนนี้ใช้รูปแบบเดิมไปก่อน ตัวอย่าง 3 แบบ: https://claude.ai/artifact/FLv9vxx25dpXmjKSbFLhHD
  - ในตัวอย่างมีบรรทัด "Computer engineering student" ใต้ชื่อ และปุ่ม "Scroll down" ด้วย ใส่แยกกับรูปเดิมได้
- เครื่องมือติดตามตลาดของตัวเอง ต่อยอดแนวคิดจาก Market IDS (เขียนโค้ดใหม่เอง) เริ่มจากกฎ + สถิติ ค่อยคุยหลังรอบ 12

## วิธีทำงานร่วมกัน

- Claude แก้ไฟล์ได้ทั้งในเครื่อง (`C:\personalweb`) และ push ขึ้น GitHub ได้เอง
- ถ้า Claude push ขึ้น GitHub ก่อน ให้รัน `git pull` ในเครื่องก่อนเริ่มแก้ทุกครั้ง ไม่งั้นจะชนกัน
