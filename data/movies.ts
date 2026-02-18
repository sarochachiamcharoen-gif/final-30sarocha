export type Movie = {
  id: number;
  title: string;
  image: string;
  description: string;
};

export const movies: Movie[] = [
  {
    id: 1,
    title: "พนอ 2",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQmFpfj7SUndySrNWYDf7RVEJT0x1uj3S_3eQ&s",
    description:
       `เมื่อคำสาปที่ควรจบลงไปแล้ว กลับตื่นขึ้นอีกครั้ง
      "พนอ" ที่คิดว่าหลุดพ้นจากเงามืดในอดีต
      ต้องหวนกลับสู่สถานที่ที่เธอไม่อยากเหยียบย่าง
      เพื่อเปิดโปงความจริงที่ถูกฝังไว้
      เพราะบางความลับ หากไม่เผชิญหน้า
      มันจะตามหลอกหลอนจนไม่มีวันหนีพ้น`,
  },
  {
    id: 2,
    title: "พี่นาค5",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT-b-NTjecalcI4Z5b7THmDwS6tm954DA5cfw&s",
    description:
        `ตำนานที่ไม่มีวันจบ…
      เมื่อคำสาปแห่ง “พี่นาค” ยังไม่ยอมปล่อยใครไปง่าย ๆ
      กลุ่มเพื่อนที่คิดว่ารอดพ้นจากอดีต
      ต้องกลับมาเผชิญหน้ากับความลับที่ถูกซ่อนไว้
      เพราะบางสัญญา… เมื่อผิดคำพูด
      สิ่งที่ตามมา อาจไม่ใช่แค่ความกลัว`,
  },
  {
    id: 3,
    title: "One piece",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrq0hE30CKBUUoP20KlDtOeomp2QaF4ArUIg&s",
    description: 
       `เมื่อเด็กหนุ่มผู้มีความฝันจะเป็นราชาโจรสลัด
      ออกเดินทางสู่ท้องทะเลกว้าง
      เพื่อค้นหาสมบัติในตำนาน “วันพีซ”
      พร้อมรวมพรรคพวกที่มีเป้าหมายของตัวเอง
      การผจญภัยครั้งนี้ ไม่ได้ทดสอบแค่พลัง
      แต่ยังทดสอบหัวใจและมิตรภาพของพวกเขา`,
  },
  {
    id: 4,
    title: "Jujutsu Kaisen",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQkJZXVhmOfi7t-axhlV0_vWCfkbRPsxI51vw&s",
    description:
       `เมื่อโลกถูกคุกคามด้วยคำสาปจากความมืด
      เด็กหนุ่มธรรมดาถูกดึงเข้าสู่สงครามที่ไม่มีทางหลีกหนี
      เขาต้องเรียนรู้การต่อสู้ด้วยพลังลี้ลับ
      และเผชิญหน้ากับปีศาจที่แข็งแกร่งเกินจินตนาการ
      เพราะทุกการตัดสินใจ อาจแลกมาด้วยชีวิต`,
  },
 {
    id: 5,
    title: "Record of Ragnarok",
    image: "https://down-th.img.susercontent.com/file/088a406413e6ab527ae35613160ac024",
    description:
      `เมื่อเหล่าเทพเจ้าตัดสินชะตามนุษยชาติ
    โอกาสสุดท้ายคือการท้าดวลกันตัวต่อตัว
    วีรบุรุษจากทุกยุคสมัยถูกปลุกขึ้นมาอีกครั้ง
    เพื่อยืนหยัดต่อกรกับพลังของเทพ
    ศึกครั้งนี้ ไม่ได้เดิมพันแค่ชัยชนะ
    แต่เดิมพันด้วยการอยู่รอดของมนุษย์ทั้งโลก`,
      
  },
   {
    id: 6,
    title: "attack on titan",
    image: "https://thumbnail.laftel.tv/items/portrait/36167934-7f26-4b50-bdc2-4bc9f41b9c25.jpg?w=450&f=WEBP",
    description:
      `เมื่อกำแพงที่เคยปกป้องมนุษย์ถูกทำลาย
    โลกที่ปลอดภัยกลับพังทลายลงในพริบตา
    เด็กหนุ่มและเพื่อนร่วมทางต้องลุกขึ้นต่อสู้
    เพื่อทวงคืนอิสรภาพจากศัตรูยักษ์
    ท่ามกลางความจริงอันโหดร้าย
    การเอาชีวิตรอดอาจแลกมาด้วยการสูญเสีย`,
      
  },
   {
    id: 7,
    title: "Frieren Beyond Journey",
    image: "https://preview.redd.it/frieren-beyond-journeys-end-season-2-new-teaser-visual-v0-825r7vrjwume1.jpeg?auto=webp&s=f42df0030e481f960e6ad4bf3eaaf8007b4f37a4",
    description:
     `การเดินทางยังไม่สิ้นสุด
    เมื่อเวลาพัดพาความทรงจำให้ชัดเจนยิ่งขึ้น
    ฟรีเรนต้องเผชิญหน้ากับอดีตที่ยังค้างคา
    และการจากลาที่ไม่อาจหลีกเลี่ยง
    ทุกก้าวของการเดินทาง
    คือบทเรียนของหัวใจและคุณค่าของการมีอยู่`,
      
  },
   {
    id: 8,
    title: "solo leveling season 2",
    image: "https://static.wikia.nocookie.net/solo-leveling/images/0/0e/Anime_Season_2_large_visual_1.png/revision/latest?cb=20240916112818",
    description:
      `หลังจากพลังที่แท้จริงตื่นขึ้น
    โลกก็ไม่เหมือนเดิมอีกต่อไป
    ฮันเตอร์ผู้เคยอ่อนแอ กลับแข็งแกร่งเกินใครคาด
    ศัตรูครั้งใหม่อันโหดเหี้ยมกำลังรออยู่เบื้องหน้า
    ทุกการต่อสู้คือการยกระดับชีวิต
    และความเป็นความตายอยู่ห่างกันเพียงก้าวเดียว`,
      
  },
   {
    id: 9,
    title: "Steel Ball Run JoJo's Bizarre",
    image: "https://dnm.nflximg.net/api/v6/BvVbc2Wxr2w6QuoANoSpJKEIWjQ/AAAAQQlwjekwb53qtGwfdo4WMxacs96Jihj-ELF6FBE_GLdIxTrS2zw0_GzqRf2S-2gCCtwuGqU25R_hZPvEuAnjbutWZNZEs6h3PEnJW91csHws90MBMtFj65jUkBiJK4yEpF1lTlkfzSnCZ0zrYrHYjFyT.jpg?r=862",
    description:
      `การแข่งขันข้ามทวีปที่เดิมพันด้วยชีวิต
    การเดินทางของนักแข่งผู้มีอดีตอันเจ็บปวด
    ท่ามกลางสนามแข่งที่เต็มไปด้วยอันตราย
    พลังลึกลับและศัตรูปริศนาคอยขัดขวางทุกย่างก้าว
    เพราะเส้นชัยครั้งนี้ ไม่ได้มีแค่ชัยชนะ
    แต่คือการทวงคืนศักดิ์ศรีและจุดหมายของชีวิต`,
      
  },
   {
    id: 10,
    title: "Kaoru Hana wa Rin to Saku",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdDCwT3Lo9sC0_nqNtXzdZR9qyB7vwis7pNg&s",
    description:
      `ท่ามกลางกำแพงที่แบ่งแยกสองโรงเรียน
    เด็กหนุ่มและเด็กสาวจากโลกที่ต่างกัน
    ได้พบกันด้วยความบังเอิญเล็ก ๆ
    ความสัมพันธ์ค่อย ๆ เติบโตอย่างอ่อนโยน
    ท่ามกลางอคติและกำแพงในใจ
    ดอกไม้แห่งความรู้สึกจึงค่อย ๆ ผลิบาน`,
      
  },
   {
    id: 11,
    title: "My Hero Academia Season 8",
    image: "https://comicbook.com/wp-content/uploads/sites/4/2025/03/My-Hero-Academia-Season-8-Anime-Poster.jpg?w=1024",
    description:
      `เมื่อสงครามระหว่างฮีโร่กับวายร้ายปะทุขึ้นอีกครั้ง
    เหล่านักเรียนต้องก้าวข้ามขีดจำกัดของตัวเอง
    เพื่อปกป้องสิ่งสำคัญและผู้คนที่รัก
    ทุกการตัดสินใจอาจเปลี่ยนชะตากรรมของโลก
    และบทพิสูจน์ความเป็นฮีโร่ที่แท้จริง
    กำลังเริ่มต้นขึ้นในฤดูกาลนี้`,
      
  },
   {
    id: 12,
    title: "Bleach: Thousand-Year Blood War Part 4",
    image: "https://a.storyblok.com/f/178900/2898x4096/828ea4fc1a/bleach-poster.png/m/filters:quality(95)format(webp)",
    description:
      `เมื่อสงครามเลือดพันปีเดินทางมาถึงบทสรุป
    พลังที่แท้จริงของทั้งสองฝ่ายถูกเปิดเผย
    ศัตรูผู้ไม่อาจถอยกำลังก้าวเข้ามา
    และเหล่าผู้พิทักษ์วิญญาณต้องยืนหยัดเป็นครั้งสุดท้าย
    เพราะปลายทางของศึกครั้งนี้
    จะเป็นตัวกำหนดชะตากรรมของทุกโลก`,
      
  },
  

];



