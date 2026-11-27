# Santa CTA v2 — bộ prompt tạo ảnh

Ngày 27/11/2026. Dùng với công cụ tạo ảnh trong ChatGPT Codex. Ảnh tạo xong gửi lại để ghép animation ông già Noel tương tác với nút "ĐẶT VÉ NGAY": chạm, đặt vào, kéo vào, thả xuống.

Một bộ ảnh dùng chung cho cả 4 kiểu. Ông già Noel được ghép từ nhiều lớp PNG và cử động bằng code, nên **không cần** vẽ từng khung hình.

## Cách dùng

1. Mở một cuộc trò chuyện Codex mới và giữ nguyên cuộc trò chuyện đó cho toàn bộ ảnh, để nhân vật giữ được đồng nhất.
2. Đính kèm banner hiện tại làm ảnh tham chiếu phong cách: `public/assets/ttc2026-banner-v3-1920.webp`.
3. Dán **Prompt 0 (luật chung)** trước, rồi tạo **ảnh gốc A1**. Chỉ đi tiếp khi ảnh gốc đã ưng ý.
4. Mỗi ảnh tiếp theo: đính kèm lại ảnh gốc A1, dán prompt tương ứng. Tải PNG về và đặt đúng tên file.
5. Để ảnh vào `source-assets/santa-v2/` và báo lại. Không cần nén hay đổi kích thước, phần đó sẽ làm khi ghép.

Thứ tự ưu tiên: **A → B → C → D**. Nhóm A và B đủ để làm kiểu "chạm" và "đặt vào". Nhóm C cần cho "kéo vào" và "thả xuống". Nhóm D là trang trí.

## Prompt 0 — luật chung (dán một lần, đầu cuộc trò chuyện)

```text
We are building a layered, animatable Santa Claus character for a Christmas classical concert website. I will ask for one PNG at a time. Every image must follow these rules unless I say otherwise:

STYLE
- Match the attached concert banner: warm storybook illustration, painterly but clean edges, rich red velvet and antique gold palette, soft warm key light from the upper left, gentle rim light.
- Palette anchors: velvet red #68171D and #B5202B, antique gold #C79A4B and #E4C68C, pale gold #F8E1AC, cream fur #F5EDDD, warm skin tones. Avoid pure white and neon colours.
- Santa is friendly, round, elegant, slightly theatrical, like a concert host. Not a mascot of any brand.

TECHNICAL
- Output a PNG with a fully transparent background. No backdrop, no floor, no cast shadow, no vignette, no text, no watermark, no frame.
- No white or coloured halo around the edges. Edges must be clean and anti-aliased against transparency.
- One single object per image, centred, with about 8% empty transparent margin on every side. Nothing cropped.
- Same camera for every part: orthographic-feeling, three-quarter view, character facing screen-left, eye level at the chest.
- Same lighting direction and same level of detail in every image.

LAYERED PARTS
- Limbs are drawn as separate pieces in a straight, neutral pose so they can be rotated in code.
- Every joint end (shoulder, elbow, wrist, hip) is a rounded cap with extra overlap: draw about 15% more material past the joint, as if it continues under the next piece.
- Do not draw the parts attached to each other unless I ask for the full character.

Reply "Ready" and wait for my first request.
```

## Nhóm A — nhân vật gốc và thân

### A1 · Ảnh gốc toàn thân — `santa-master.png` (2048×2048)

```text
Image A1, file "santa-master.png", 2048x2048.
The full-body master reference of our Santa. Standing, three-quarter view facing screen-left, weight on both feet, arms hanging relaxed and slightly away from the body, hands open, warm smile, eyes open looking slightly toward the viewer.
Costume: deep velvet red coat with cream fur trim, antique gold buttons and a gold-embroidered belt buckle, black leather belt, black boots with a gold stitch, red hat with a cream fur brim and pompom. Neat full white beard with soft warm shadows.
This image is the identity reference for every later image: keep proportions about 3.2 heads tall.
```

Kiểm tra trước khi đi tiếp: mặt, râu, áo đẹp, tay không che thân quá nhiều, nền trong suốt thật (không phải ô caro vẽ vào ảnh).

### A2 · Thân không tay, không đầu — `santa-torso.png` (2048×2048)

```text
Image A2, file "santa-torso.png", 2048x2048. Use the attached master Santa exactly (same coat, belt, buckle, legs, boots, scale and angle).
Draw ONLY the body from neck to boots, WITHOUT the head and WITHOUT the arms. Keep the legs and boots attached to this piece.
Shoulders end in clean, rounded sockets where arms will attach; the coat fabric and fur trim at the shoulders look finished, not cut.
At the neck, show the top of the fur collar with a rounded opening where the head will sit.
Same position on the canvas as in the master, so the parts line up when stacked.
```

### A3 · Đầu, cười — `santa-head-smile.png` (1024×1024)

```text
Image A3, file "santa-head-smile.png", 1024x1024. Use the attached master Santa exactly.
Draw ONLY the head with hat, beard and the lower edge of the beard; no neck, no collar. Warm closed-mouth smile, eyes open.
The bottom of the beard is soft and full so it can overlap the collar. Same angle and lighting as the master.
```

### A4 · Đầu, ngạc nhiên vui — `santa-head-wow.png` (1024×1024)

```text
Image A4, file "santa-head-wow.png", 1024x1024. Identical to the previous head (same size, angle, hat, beard outline and position on the canvas). Only change the expression: eyebrows raised, eyes wide and sparkling, small open "oh!" mouth, delighted.
```

### A5 · Đầu, nháy mắt — `santa-head-wink.png` (1024×1024)

```text
Image A5, file "santa-head-wink.png", 1024x1024. Identical to the smile head in size, angle and position. Only change the expression: winking with his left eye (screen-right eye closed), cheerful grin.
```

## Nhóm B — tay

Tay vẽ thẳng, buông dọc xuống, để có thể xoay quanh khớp vai và khuỷu bằng code. Tay phải là tay ở phía trước, gần người xem.

### B1 · Cánh tay trên phải — `santa-arm-right-upper.png` (1024×1024)

```text
Image B1, file "santa-arm-right-upper.png", 1024x1024. Use the attached master Santa.
Draw ONLY Santa's right upper arm (the arm closer to the viewer), from shoulder to elbow, hanging straight down, vertical on the canvas.
Velvet red sleeve. Top end: rounded shoulder cap with extra overlap. Bottom end: rounded elbow cap with extra overlap. No hand, no forearm.
```

### B2 · Cẳng tay phải — `santa-arm-right-lower.png` (1024×1024)

```text
Image B2, file "santa-arm-right-lower.png", 1024x1024. Same sleeve as B1.
Draw ONLY the right forearm, elbow to wrist, hanging straight down, vertical. Ends with the cream fur cuff at the wrist. Top end: rounded elbow cap with overlap. No hand.
```

### B3 · Cánh tay trên trái — `santa-arm-left-upper.png` (1024×1024)

```text
Image B3, file "santa-arm-left-upper.png", 1024x1024. Same as B1 but Santa's left upper arm (the arm farther from the viewer): slightly darker because it is partly in shadow, slightly smaller for depth. Vertical, rounded caps with overlap at both ends.
```

### B4 · Cẳng tay trái — `santa-arm-left-lower.png` (1024×1024)

```text
Image B4, file "santa-arm-left-lower.png", 1024x1024. Same as B2 but the left forearm, in light shadow, slightly smaller. Ends with the fur cuff. Vertical.
```

### B5 → B8 · Bàn tay (găng tay) — mỗi file 768×768

Dán lần lượt, mỗi lần một ảnh:

```text
Image B5, file "santa-hand-right-open.png", 768x768. Santa's right hand in a black leather glove with a gold stitch, open and relaxed, palm facing the viewer, fingers pointing down. The wrist end is rounded with overlap so it can tuck inside the fur cuff. Only the hand.
```

```text
Image B6, file "santa-hand-right-point.png", 768x768. Same glove and scale as the open right hand. Index finger extended pointing straight down, other fingers curled, as if about to tap a button. Only the hand.
```

```text
Image B7, file "santa-hand-right-grip.png", 768x768. Same glove and scale. Hand closed in a loose grip, as if holding the edge of a card or a rope, fingers pointing down. Only the hand.
```

```text
Image B8, file "santa-hand-left-open.png", 768x768. Santa's left hand, same black gold-stitched glove, slightly smaller and in light shadow, open, fingers pointing down. Only the hand.
```

### B9 · Vẫy tay toàn cánh tay (dự phòng) — `santa-arm-right-wave.png` (1024×1024)

```text
Image B9, file "santa-arm-right-wave.png", 1024x1024. A complete right arm in one piece (upper arm, forearm, fur cuff and open gloved hand), bent at the elbow, hand raised beside the head and waving. Rounded shoulder cap with overlap at the top. Only the arm.
```

## Nhóm C — vật cầm và phương tiện

### C1 · Tấm vé vàng — `ticket-gold.png` (1536×768)

```text
Image C1, file "ticket-gold.png", 1536x768. A single concert ticket seen straight on, flat, landscape, with notched semicircle cut-outs on the left and right edges and a dashed perforation line one third from the right. Antique gold foil with a subtle embossed holly pattern and a thin velvet-red border. Leave the main area plain and empty: no text, no numbers. Slight paper thickness at the edges.
```

### C2 · Hộp quà — `gift-box.png` (1024×1024)

```text
Image C2, file "gift-box.png", 1024x1024. A square gift box in three-quarter view matching our lighting: velvet red wrapping, antique gold satin ribbon and a generous bow. No tag, no text.
```

### C3 · Túi quà — `santa-sack.png` (1536×1536)

```text
Image C3, file "santa-sack.png", 1536x1536. Santa's sack in deep burgundy velvet with a gold drawstring, full and soft, a few wrapped gifts peeking out of the open top. Three-quarter view facing screen-left. No text.
```

### C4 · Xe trượt, không có ông già Noel — `sleigh.png` (2048×1024)

```text
Image C4, file "sleigh.png", 2048x1024. An elegant wooden sleigh in profile facing screen-left: lacquered velvet red body, antique gold scrollwork and curled gold runners, a cream cushioned seat. Empty, no Santa, no reindeer. The seat must be clearly visible so Santa can be placed sitting in it.
```

### C5 · Tuần lộc đang bay — `reindeer-fly.png` (1536×1024)

```text
Image C5, file "reindeer-fly.png", 1536x1024. One reindeer in profile flying toward screen-left, legs gracefully tucked in a gallop pose, warm brown coat, cream chest, small antlers, a red velvet harness with tiny gold bells. Same illustration style. No reins.
```

### C6 · Ông già Noel ngồi (để đặt lên xe) — `santa-sitting.png` (2048×2048)

```text
Image C6, file "santa-sitting.png", 2048x2048. Our same master Santa, now sitting as if on a sleigh seat, seen in profile facing screen-left, body slightly leaning forward with joy, WITHOUT the right arm (we animate it separately; show a clean rounded shoulder socket on the right side). Legs bent, boots forward. Only Santa, no sleigh.
```

### C7 · Dây cương — `reins.png` (1536×512)

```text
Image C7, file "reins.png", 1536x512. A straight horizontal strip of red leather reins with small gold bells spaced along it, lying perfectly straight across the canvas from left edge to right edge. Thin, clean, no knots.
```

## Nhóm D — trang trí và hiệu ứng

### D1 · Bụi tuyết lấp lánh — `fx-sparkle-burst.png` (1024×1024)

```text
Image D1, file "fx-sparkle-burst.png", 1024x1024. A radial burst of pale gold and cream sparkle particles and tiny four-point stars, dense in the centre and fading out toward the edges, as if magic dust just exploded. Transparent background.
```

### D2 · Ngôi sao đơn — `fx-star.png` (512×512)

```text
Image D2, file "fx-star.png", 512x512. A single four-point twinkle star in pale gold with a soft warm glow, symmetrical. Transparent background.
```

### D3 · Bông tuyết — `fx-snowflake-1.png`, `fx-snowflake-2.png`, `fx-snowflake-3.png` (512×512)

```text
Image D3, three separate files "fx-snowflake-1.png", "fx-snowflake-2.png", "fx-snowflake-3.png", 512x512 each. Three different delicate snowflakes in cream with a faint gold tint, flat front view, transparent background. Generate them one at a time.
```

### D4 · Vệt bụi bay — `fx-trail.png` (2048×512)

```text
Image D4, file "fx-trail.png", 2048x512. A horizontal trail of glittering gold dust and tiny stars, thick and bright on the right end and thinning to nothing on the left end, like the trail behind a flying sleigh. Transparent background.
```

### D5 · Mũ Noel nhỏ đội lên nút — `cta-hat.png` (768×768)

```text
Image D5, file "cta-hat.png", 768x768. A small Santa hat seen from the front, slightly tilted to the right, red velvet with a cream fur brim and pompom, the same material as Santa's hat. The brim is flat at the bottom so it can sit on top of a pill-shaped button.
```

## Kiểm tra ảnh trước khi gửi

- [ ] Mở PNG trên nền tối và nền sáng: không có viền trắng, không có ô caro vẽ giả.
- [ ] Mặt, màu áo, găng tay giống ảnh gốc A1 ở mọi tấm.
- [ ] Tay, cẳng tay, bàn tay đều thẳng đứng; hai đầu khớp bo tròn và có phần dư.
- [ ] Không có chữ, logo hay chữ ký trong ảnh.
- [ ] Tên file đúng như trên. Tạo lại tấm nào thì giữ nguyên tên.

Nếu Codex trả ảnh có nền (không trong suốt): yêu cầu lại với câu "Regenerate with a truly transparent PNG background (alpha channel), no checkerboard drawn into the image." Nếu vẫn không được, cứ gửi ảnh nền trơn một màu, phần tách nền sẽ xử lý khi ghép.

## Mỗi kiểu tương tác cần những ảnh nào

| Kiểu | Ảnh tối thiểu |
|---|---|
| Chạm | A2, A3, A4, B1, B2, B6, D2 |
| Đặt vào | A2, A3, A5, B1–B4, B7, B8, C1 hoặc C2, D1 |
| Kéo vào | A2, A3, A4, B1, B2, B7, C1, D4 |
| Thả xuống | C4, C5, C6, C7, B1, B2, B5, A3, D1, D4 (+ D3 nếu muốn tuyết) |
| Trang trí thêm | D5, D3 |
