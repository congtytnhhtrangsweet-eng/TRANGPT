import type { QuestionItem } from '../types';

export interface PracticeDeck {
  id: string;
  title: string;
  questionIds: string[];
}

export const PRACTICE_DECKS: PracticeDeck[] = [
  {
    "id": "bo-de-01",
    "title": "BỘ ĐỀ 01 – LIT201",
    "questionIds": [
      "q001",
      "q002",
      "q003",
      "q004",
      "q005",
      "q006",
      "q007",
      "q008",
      "q009",
      "q010",
      "q011",
      "q012",
      "q013",
      "q014",
      "q015",
      "q016",
      "q017",
      "q018",
      "q019",
      "q020",
      "q021",
      "q022",
      "q023",
      "q024",
      "q025",
      "q026",
      "q027",
      "q028",
      "q029",
      "q030"
    ]
  },
  {
    "id": "bo-de-02",
    "title": "BỘ ĐỀ 02 – LIT201",
    "questionIds": [
      "q031",
      "q032",
      "q033",
      "q034",
      "q035",
      "q036",
      "q037",
      "q038",
      "q028",
      "q039",
      "q040",
      "q041",
      "q042",
      "q043",
      "q044",
      "q045",
      "q046",
      "q047",
      "q048",
      "q049",
      "q050",
      "q051",
      "q052",
      "q053",
      "q027",
      "q054",
      "q055",
      "q056",
      "q057",
      "q008"
    ]
  },
  {
    "id": "bo-de-03",
    "title": "BỘ ĐỀ 03 – LIT201",
    "questionIds": [
      "q058",
      "q059",
      "q060",
      "q061",
      "q062",
      "q063",
      "q064",
      "q065",
      "q066",
      "q067",
      "q068",
      "q069",
      "q070",
      "q071",
      "q072",
      "q073",
      "q074",
      "q075",
      "q076",
      "q057",
      "q077",
      "q078",
      "q079",
      "q080",
      "q081",
      "q082",
      "q039",
      "q083",
      "q084",
      "q004"
    ]
  },
  {
    "id": "bo-de-04",
    "title": "BỘ ĐỀ 04 – LIT201",
    "questionIds": [
      "q085",
      "q086",
      "q087",
      "q088",
      "q089",
      "q090",
      "q091",
      "q092",
      "q093",
      "q094",
      "q095",
      "q096",
      "q097",
      "q098",
      "q099",
      "q100",
      "q101",
      "q102",
      "q103",
      "q084",
      "q104",
      "q105",
      "q106",
      "q107",
      "q108",
      "q074",
      "q109",
      "q060",
      "q110",
      "q036"
    ]
  },
  {
    "id": "bo-de-05",
    "title": "BỘ ĐỀ 05 – LIT201",
    "questionIds": [
      "q111",
      "q112",
      "q113",
      "q114",
      "q115",
      "q116",
      "q117",
      "q118",
      "q119",
      "q054",
      "q120",
      "q121",
      "q122",
      "q056",
      "q123",
      "q124",
      "q125",
      "q126",
      "q127",
      "q128",
      "q129",
      "q130",
      "q131",
      "q132",
      "q133",
      "q077",
      "q041",
      "q134",
      "q049",
      "q099"
    ]
  },
  {
    "id": "bo-de-06",
    "title": "BỘ ĐỀ 06 – LIT201",
    "questionIds": [
      "q135",
      "q136",
      "q137",
      "q138",
      "q139",
      "q140",
      "q141",
      "q142",
      "q143",
      "q144",
      "q145",
      "q146",
      "q147",
      "q148",
      "q149",
      "q150",
      "q026",
      "q151",
      "q152",
      "q153",
      "q154",
      "q029",
      "q155",
      "q030",
      "q156",
      "q089",
      "q070",
      "q125",
      "q031",
      "q127"
    ]
  },
  {
    "id": "bo-de-07",
    "title": "BỘ ĐỀ 07 – LIT201",
    "questionIds": [
      "q157",
      "q158",
      "q159",
      "q160",
      "q161",
      "q162",
      "q163",
      "q164",
      "q165",
      "q166",
      "q167",
      "q168",
      "q169",
      "q170",
      "q171",
      "q055",
      "q172",
      "q110",
      "q173",
      "q174",
      "q175",
      "q176",
      "q177",
      "q178",
      "q179",
      "q111",
      "q063",
      "q065",
      "q071",
      "q180"
    ]
  },
  {
    "id": "bo-de-08",
    "title": "BỘ ĐỀ 08 – LIT201",
    "questionIds": [
      "q181",
      "q083",
      "q182",
      "q183",
      "q184",
      "q185",
      "q186",
      "q180",
      "q187",
      "q188",
      "q134",
      "q189",
      "q190",
      "q191",
      "q192",
      "q193",
      "q109",
      "q194",
      "q195",
      "q196",
      "q197",
      "q198",
      "q199",
      "q082",
      "q200",
      "q048",
      "q153",
      "q021",
      "q132",
      "q095"
    ]
  }
];

export const LIT201_QUESTIONS: QuestionItem[] = [
  {
    "id": "q001",
    "topicId": "chuyen-de-2",
    "question": "Tập thơ nào dưới đây đánh dấu bước ngoặt quan trọng và khẳng định phong cách nghệ thuật độc đáo, kì dị của Hàn Mặc Tử trong phong trào Thơ mới?",
    "options": [
      "“Đau thương” (Thơ Điên).",
      "“Nhật ký trong tù”.",
      "“Từ ấy”.",
      "“Góc sân và khoảng trời”."
    ],
    "correctIndex": 0,
    "explanation": "Đau thương (Thơ Điên) thể hiện rõ nét phong cách độc đáo, kì dị của Hàn Mặc Tử.",
    "hint": "Nhớ tập thơ tiêu biểu của tác giả."
  },
  {
    "id": "q002",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), đại từ “ai” trong câu “Thầm thĩ với ai ngồi dưới trúc” có đặc điểm gì về đối tượng được nói đến?",
    "options": [
      "Không xác định rõ danh tính của người được nhắc tới.",
      "Nêu chính xác họ tên người được nhắc tới.",
      "Xác định người được nhắc tới là tác giả.",
      "Xác định người được nhắc tới là người gánh thóc."
    ],
    "correctIndex": 0,
    "explanation": "Ai là đại từ phiếm chỉ, không xác định danh tính cụ thể của người được nói tới.",
    "hint": "Xét chức năng của đại từ trong câu."
  },
  {
    "id": "q003",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\", câu hát \"Chả nên gia thất thì về\" cho thấy điều gì về Xúy Vân?",
    "options": [
      "Nàng ý thức được nỗi bất hạnh và mong muốn thoát khỏi cuộc hôn nhân không hạnh phúc.",
      "Nàng hoàn toàn hài lòng với cuộc sống hôn nhân hiện tại.",
      "Nàng muốn từ bỏ mọi khát vọng tình yêu.",
      "Nàng không quan tâm đến tương lai của bản thân."
    ],
    "correctIndex": 0,
    "explanation": "Lời hát chả nên gia thất thì về bộc lộ ý thức về cuộc hôn nhân bất hạnh và mong thoát khỏi nó.",
    "hint": "Chú ý thái độ đối với gia thất."
  },
  {
    "id": "q004",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích “Xúy Vân giả dại” trích “chèo Kim Nham”, vì sao Xúy Vân nói: “Tôi chắp tay lạy bạn đừng cười”?",
    "options": [
      "Vì nàng khao khát được gia đình đón nhận, che chở.",
      "Vì nàng vừa sợ sự lên án của người đời, vừa mong cầu sự đồng cảm cho ước vọng hạnh phúc nhỏ nhoi của bản thân.",
      "Vì nàng muốn thanh minh, phân bua với mọi người nàng là người có lòng thủy chung.",
      "Vì nàng mong muốn Trần Phương không phụ bạc mình."
    ],
    "correctIndex": 1,
    "explanation": "Lời cầu xin đừng cười vừa cho thấy nỗi sợ phán xét, vừa thể hiện mong muốn được đồng cảm.",
    "hint": "Chú ý sắc thái khẩn cầu của lời hát."
  },
  {
    "id": "q005",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), câu “Sáu người né mình tiến vào như một bọn thợ nề, thận trọng khiêng cái thang gỗ đặt ngang trên vai.” sử dụng biện pháp tu từ nào nổi bật?",
    "options": [
      "So sánh.",
      "Câu hỏi tu từ.",
      "Nhân hóa.",
      "Nói quá."
    ],
    "correctIndex": 0,
    "explanation": "Hình ảnh sáu người khiêng gông được đối chiếu với bọn thợ nề qua từ như.",
    "hint": "Xác định hai đối tượng được đối chiếu."
  },
  {
    "id": "q006",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), vì sao việc dựng bia có thể góp phần bồi đắp nguyên khí?",
    "options": [
      "Vì tôn vinh người tài và khích lệ kẻ sĩ rèn luyện, từ đó tạo thêm nguồn hiền tài cho đất nước.",
      "Vì nhà vua thu thêm được thuế từ những người hiền tài.",
      "Vì giảm bớt số người đi thi.",
      "Vì bia đá làm đẹp cho kinh thành, thu hút được nhiều người tham quan."
    ],
    "correctIndex": 0,
    "explanation": "Việc lưu danh khuyến khích kẻ sĩ tu dưỡng và cống hiến, góp phần tạo nguồn nhân tài.",
    "hint": "Liên hệ sự khích lệ với bồi đắp nguyên khí."
  },
  {
    "id": "q007",
    "topicId": "chuyen-de-4",
    "question": "Biện pháp nghệ thuật nào được sử dụng ở đoạn văn sau trích trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung)? / “Đã yêu mến cho khoa danh, lại đề cao bằng tước trật. Ban ân rất lớn mà vẫn cho là chưa đủ. Lại nêu tên ở tháp Nhạn, ban cho danh hiệu Long hổ, bày tiệc Văn hỉ. Triều đình mừng được người tài, không có việc gì không làm đến mức cao nhất”.",
    "options": [
      "So sánh, ẩn dụ.",
      "Hoán dụ, chêm xen.",
      "Đảo ngữ, nhân hóa.",
      "Liệt kê, tăng tiến."
    ],
    "correctIndex": 3,
    "explanation": "Các ân huệ được kể nối tiếp và tăng dần, nhấn mạnh mức độ trọng đãi hiền tài.",
    "hint": "Xem cách sắp xếp chuỗi dẫn chứng."
  },
  {
    "id": "q008",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích “Xúy Vân giả dại” trích “chèo Kim Nham”, đoạn lời thoại được thể hiện theo điệu “con gà rừng” cho biết những điều gì về cảnh ngộ đời sống của Xúy Vân?",
    "options": [
      "Nàng đang sống trong cảnh mặn nồng, êm đềm của cuộc sống hôn nhân.",
      "Nàng đang tận hưởng những ngày tháng hạnh phúc bên người tình của mình.",
      "Nàng đang phải sống trong nỗi đau đớn, tủi hổ vì bị láng giềng chê cười, bị mang tiếng bỏ chồng, theo người tình.",
      "Nàng đang sống trong vòng tay bao bọc, khoan dung của gia đình mình."
    ],
    "correctIndex": 2,
    "explanation": "Lời hát điệu con gà rừng gợi nỗi đau, tủi hổ và sự chê cười của người xung quanh.",
    "hint": "Liên hệ cảnh ngộ với sức ép dư luận."
  },
  {
    "id": "q009",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), từ láy “lấm tấm” trong câu thơ “Đôi mái nhà tranh lấm tấm vàng” có tác dụng gì?",
    "options": [
      "Gợi ánh nắng bao phủ đồng đều trên toàn bộ mái nhà.",
      "Gợi sự chuyển động mạnh mẽ của những mái nhà trong gió.",
      "Gợi vẻ tối tăm của mái nhà khi chiều xuống.",
      "Gợi những điểm sáng vàng nhỏ, phân bố rải rác trên mái nhà tranh."
    ],
    "correctIndex": 3,
    "explanation": "Lấm tấm gợi những điểm sáng vàng nhỏ, rải rác trên mái nhà.",
    "hint": "Quan sát sắc thái tượng hình của từ láy."
  },
  {
    "id": "q010",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\", Xúy Vân giả dại chủ yếu nhằm mục đích gì?",
    "options": [
      "Thoát khỏi Kim Nham để đi theo Trần Phương.",
      "Khiến Kim Nham quan tâm đến mình hơn.",
      "Trả thù những người từng chê cười mình.",
      "Khiến cha mẹ thay đổi cách nhìn về mình."
    ],
    "correctIndex": 0,
    "explanation": "Xúy Vân giả dại để tìm cách thoát khỏi Kim Nham và theo Trần Phương.",
    "hint": "Phân biệt mục đích và kết quả của hành động."
  },
  {
    "id": "q011",
    "topicId": "chuyen-de-4",
    "question": "Văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung) thuộc thể loại gì?",
    "options": [
      "Văn bia.",
      "Chiếu.",
      "Cáo.",
      "Hịch."
    ],
    "correctIndex": 0,
    "explanation": "Đoạn trích thuộc bài kí đề danh khắc bia tiến sĩ, nên là văn bia.",
    "hint": "Liên hệ xuất xứ với thể loại."
  },
  {
    "id": "q012",
    "topicId": "chuyen-de-3",
    "question": "Tác dụng của việc đan xen những câu hát tỉnh táo với những câu hát điên dại trong đoạn trích \"Xúy Vân giả dại\" (trích \"chèo Kim Nham\") là gì?",
    "options": [
      "Làm nổi bật tâm trạng phức tạp, mâu thuẫn và nỗi đau bị dồn nén của Xúy Vân.",
      "Khiến nhân vật chỉ hiện lên như một người gây cười.",
      "Làm mất đi tính thống nhất trong việc xây dựng nhân vật.",
      "Nhằm kéo dài thời gian biểu diễn."
    ],
    "correctIndex": 0,
    "explanation": "Đan xen lời tỉnh và dại biểu hiện mâu thuẫn, tâm trạng phức tạp và nỗi đau dồn nén.",
    "hint": "Xem hiệu quả khắc họa nội tâm."
  },
  {
    "id": "q013",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), hình ảnh viên quản ngục “khúm núm” bên cạnh Huấn Cao trong cảnh cho chữ góp phần làm rõ điều gì?",
    "options": [
      "Quyền lực tinh thần của cái đẹp và tài hoa đã vượt lên trên sự phân chia địa vị trong nhà tù.",
      "Sự oai nghiêm của viên quản ngục trước Huấn Cao.",
      "Sự yếu đuối về thể chất của viên quản ngục trước người tử tù Huấn Cao.",
      "Sự thay đổi hoàn toàn về địa vị xã hội giữa hai nhân vật sau khi Huấn Cao được trả tự do."
    ],
    "correctIndex": 0,
    "explanation": "Dáng vẻ khúm núm cho thấy quản ngục kính phục người tử tù có uy quyền tinh thần vượt lên địa vị xã hội.",
    "hint": "So sánh vị thế hành chính và tinh thần."
  },
  {
    "id": "q014",
    "topicId": "chuyen-de-1",
    "question": "Đáp án nào đúng về giá trị nội dung của truyện ngắn “Chữ người tử tù” (Nguyễn Tuân)?",
    "options": [
      "Khắc họa thành công hình tượng Huấn Cao – một con người tài hoa, có cái tâm trong sáng và khí phách hiên ngang bất khuất.",
      "Thể hiện quan niệm về cái đẹp, khẳng định sự bất tử của cái đẹp.",
      "Bộc lộ tấm lòng yêu nước thầm kín của nhà văn Nguyễn Tuân.",
      "Tất cả các đáp án đều đúng."
    ],
    "correctIndex": 3,
    "explanation": "Ba phương án đầu đều nêu những phương diện nội dung được khái quát trong ngân hàng: nhân vật, cái đẹp và lòng yêu nước thầm kín.",
    "hint": "Xem xét từng nhận định trước khi chọn phương án tổng hợp."
  },
  {
    "id": "q015",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), chi tiết nào thể hiện rõ thái độ khinh miệt của Huấn Cao đối với quản ngục khi chưa hiểu được tấm lòng của quản ngục?",
    "options": [
      "“Ngươi hỏi ta muốn gì? Ta chỉ muốn có một điều. Là nhà ngươi đừng đặt chân vào đây”.",
      "“Ở đây lẫn lộn. Ta khuyên thầy Quản nên thay đổi chốn ở đi”.",
      "“Thiếu chút nữa, ta đã phụ mất một tấm lòng trong thiên hạ”.",
      "“Ta cảm cái tấm lòng biệt nhỡn liên tài của các người”."
    ],
    "correctIndex": 0,
    "explanation": "Lời yêu cầu quản ngục không đặt chân vào buồng giam bộc lộ thái độ cự tuyệt thẳng thừng.",
    "hint": "Xác định thời điểm trước khi hai người hiểu nhau."
  },
  {
    "id": "q016",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), việc Huấn Cao thay đổi thái độ sau khi hiểu rõ tấm lòng của viên quản ngục góp phần thể hiện quan niệm nào của tác giả về con người?",
    "options": [
      "Con người có thể nhận ra, trân trọng những giá trị tốt đẹp ở người khác khi vượt qua định kiến về địa vị và hoàn cảnh, từ đó tạo nên sự gặp gỡ giữa những tâm hồn đồng điệu.",
      "Địa vị xã hội quyết định hoàn toàn cách con người đánh giá nhau trong mọi hoàn cảnh.",
      "Sự biệt đãi về vật chất có thể làm thay đổi phẩm chất và quan điểm sống của Huấn Cao.",
      "Quyền lực của nhà lao là nguyên nhân chủ yếu khiến hai nhân vật thay đổi cách ứng xử."
    ],
    "correctIndex": 0,
    "explanation": "Thay đổi thái độ cho thấy khả năng vượt qua định kiến địa vị để nhận ra tâm hồn đồng điệu.",
    "hint": "Xem diễn biến nhận thức của Huấn Cao."
  },
  {
    "id": "q017",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), câu “Thiếu chút nữa, ta đã phụ mất một tấm lòng trong thiên hạ” cho thấy Huấn Cao nhận ra điều gì?",
    "options": [
      "Viên quản ngục là người có một tấm lòng đáng quý, biết trân trọng tài năng và cái đẹp.",
      "Viên quản ngục muốn dùng quyền lực để khuất phục Huấn Cao.",
      "Viên quản ngục chỉ tìm cách kéo dài thời gian thi hành án cho Huấn Cao.",
      "Viên quản ngục mong Huấn Cao thay đổi quan điểm về cuộc khởi nghĩa."
    ],
    "correctIndex": 0,
    "explanation": "Lời tự trách cho thấy Huấn Cao đã hiểu tấm lòng đáng quý của quản ngục.",
    "hint": "Chú ý cụm từ tấm lòng trong thiên hạ."
  },
  {
    "id": "q018",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), không gian gắn với hình ảnh “tiếng ca vắt vẻo” là nơi nào?",
    "options": [
      "Lưng chừng núi.",
      "Dọc bờ sông.",
      "Trên giàn thiên lí.",
      "Bên mái nhà tranh."
    ],
    "correctIndex": 0,
    "explanation": "Câu thơ đặt tiếng ca ở lưng chừng núi.",
    "hint": "Tìm cụm từ chỉ vị trí trong câu."
  },
  {
    "id": "q019",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), từ \"biệt nhỡn\" được hiểu như thế nào?",
    "options": [
      "Cái nhìn, thái độ ứng xử thể hiện sự kính trọng đặc biệt.",
      "Cái nhìn, thái độ ứng xử thể hiện sự coi thường.",
      "Cái nhìn, thái độ ứng xử thể hiện sự miệt thị.",
      "Cái nhìn, thái độ ứng xử thể hiện sự sợ hãi."
    ],
    "correctIndex": 0,
    "explanation": "Biệt nhỡn là cái nhìn đặc biệt, biểu thị thái độ coi trọng đối tượng.",
    "hint": "Liên hệ cụm biệt nhỡn liên tài."
  },
  {
    "id": "q020",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), khi nguyên khí thịnh thì thế nước như thế nào?",
    "options": [
      "Mạnh, rồi lên cao.",
      "Yếu, rồi xuống thấp.",
      "Giữ nguyên như cũ.",
      "Giàu có nhưng dân yếu."
    ],
    "correctIndex": 0,
    "explanation": "Văn bản nêu nguyên khí thịnh thì thế nước mạnh, rồi lên cao.",
    "hint": "Đối chiếu vế thứ nhất của câu luận đề."
  },
  {
    "id": "q021",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), cụm từ “kẻ sĩ chốn trường ốc lều tranh” gợi lên hoàn cảnh nào của những người có học?",
    "options": [
      "Cuộc sống giàu sang của những người đã giữ chức vụ cao trong triều đình.",
      "Cuộc sống ẩn dật của những người không quan tâm đến việc học hành.",
      "Hoàn cảnh học tập, xuất thân còn giản dị, khiêm nhường của những người có học.",
      "Hoàn cảnh sinh sống của những người chuyên làm công việc buôn bán."
    ],
    "correctIndex": 2,
    "explanation": "Trường ốc lều tranh gợi hoàn cảnh giản dị, khiêm nhường của kẻ sĩ khi học tập.",
    "hint": "Xét sắc thái của hình ảnh lều tranh."
  },
  {
    "id": "q022",
    "topicId": "chuyen-de-2",
    "question": "“Trong làn nắng ửng khói mơ tan / Đôi mái nhà tranh lấm tấm vàng / Sột soạt gió trêu tà áo biếc / Trên giàn thiên lí. Bóng xuân sang.” / (Hàn Mặc Tử, “Mùa xuân chín”) / Sự kết hợp giữa hình ảnh “làn nắng ửng” và “khói mơ tan” trong câu thơ đầu gợi lên bức tranh thiên nhiên như thế nào?",
    "options": [
      "Cảnh sớm xuân mờ ảo, tinh khôi với ánh nắng nhẹ hòa cùng lớp sương mờ đang dần tan đi.",
      "Bức tranh mùa hạ oi nồng với khói bốc lên từ những mái nhà tranh.",
      "Cảnh mùa thu u buồn, ảm đạm phủ đầy sương mù dày đặc.",
      "Bức tranh mùa đông lạnh lẽo, âm u không có ánh mặt trời."
    ],
    "correctIndex": 0,
    "explanation": "Nắng mới lên và khói mơ đang tan tạo nên không gian sớm xuân mờ ảo, tinh khôi.",
    "hint": "Quan sát sự kết hợp của ánh sáng và làn khói."
  },
  {
    "id": "q023",
    "topicId": "chuyen-de-4",
    "question": "Từ văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), anh/chị rút ra được bài học gì về vai trò của hiền tài đối với đất nước?",
    "options": [
      "Một quốc gia suy hay thịnh đều phụ thuộc vào đội ngũ hiền tài.",
      "Hiền tài là những người làm nên sự sống còn cũng như thúc đẩy sự phát triển của đất nước.",
      "Nếu một đất nước thiếu hiền tài, đất nước đó sẽ không thể phát triển một cách bền vững và lâu dài.",
      "Tất cả các đáp án đều đúng."
    ],
    "correctIndex": 3,
    "explanation": "Ba nhận định đầu đều khẳng định vai trò thiết yếu của hiền tài theo lập luận của văn bản.",
    "hint": "Đọc cả ba phương án trước khi chọn."
  },
  {
    "id": "q024",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), câu hỏi tu từ: “- Chị ấy, năm nay còn gánh thóc/ Dọc bờ sông trắng nắng chang chang?” thể hiện cảm xúc gì của tác giả?",
    "options": [
      "Sự băn khoăn, nỗi lo âu cho hiện tại, cho sự phôi phai theo thời gian.",
      "Cảm thấy hạnh phúc về một thời tươi đẹp đã xa.",
      "Nỗi nghẹn ngào khi nghĩ về người yêu trong quá khứ.",
      "Sự uất ức khi cuộc sống không như ý nguyện."
    ],
    "correctIndex": 0,
    "explanation": "Câu hỏi về người gánh thóc bộc lộ băn khoăn trước hiện tại và sự phôi phai của thời gian.",
    "hint": "Chú ý sắc thái câu hỏi ở cuối bài."
  },
  {
    "id": "q025",
    "topicId": "chuyen-de-3",
    "question": "Nhân vật trung tâm trong đoạn trích \"Xúy Vân giả dại\" (trích \"Chèo Kim Nham\") là ai?",
    "options": [
      "Xúy Vân",
      "Thị Mầu",
      "Đào Huế",
      "Thị Kính"
    ],
    "correctIndex": 0,
    "explanation": "Xúy Vân là nhân vật trung tâm, được khắc họa qua hành động giả dại và lời hát.",
    "hint": "Dựa vào nhan đề đoạn trích."
  },
  {
    "id": "q026",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), từ “hiền tài” được dành riêng để chỉ ai?",
    "options": [
      "Người hiền lành và không bao giờ nổi nóng vì bất kì chuyện gì.",
      "Người tài giỏi, có phẩm chất cao quý nổi bật, là thành phần ưu tú của xã hội.",
      "Người có đạo đức và được xã hội ngợi ca vì những hành động tương thân tương ái.",
      "Người có khả năng ứng biến linh hoạt trong mọi tình huống."
    ],
    "correctIndex": 1,
    "explanation": "Hiền tài là những người có tài năng và phẩm chất tốt, không chỉ hiền lành hoặc giỏi ứng biến.",
    "hint": "Tách nghĩa hai thành tố hiền và tài."
  },
  {
    "id": "q027",
    "topicId": "chuyen-de-3",
    "question": "Đoạn trích “Xúy Vân giả dại” trích “chèo Kim Nham” kể về sự việc gì?",
    "options": [
      "Xúy Vân đau khổ vì bị Trần Phương lừa gạt và nàng hóa điên thật.",
      "Xúy Vân giả điên với hi vọng thoát khỏi Kim Nham để theo Trần Phương.",
      "Xúy Vân vì không chịu nổi cảnh xa chồng nên giả điên để chồng trở về.",
      "Xúy Vân vì thương nhớ chồng nên hóa điên."
    ],
    "correctIndex": 1,
    "explanation": "Xúy Vân giả dại với hi vọng thoát cuộc hôn nhân cùng Kim Nham để theo Trần Phương.",
    "hint": "Nhớ tình huống chính của tích chèo."
  },
  {
    "id": "q028",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), cụm từ “Ngày mai” trong câu thơ “Ngày mai trong đám xuân xanh ấy” có vai trò gì trong việc triển khai mạch thơ?",
    "options": [
      "Đưa người đọc trở về những sự kiện đã diễn ra trong quá khứ.",
      "Chuyển từ việc miêu tả cảnh vật, con người trong hiện tại sang hình dung về sự đổi thay trong tương lai.",
      "Xác định chính xác thời điểm bắt đầu của mùa xuân.",
      "Đánh dấu sự chuyển đổi không gian từ đồi núi xuống bờ sông."
    ],
    "correctIndex": 1,
    "explanation": "Ngày mai mở ra viễn cảnh tương lai, đối chiếu với cảnh xuân hiện tại.",
    "hint": "Xác định mốc thời gian và sự chuyển mạch."
  },
  {
    "id": "q029",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), “cảnh tượng xưa nay chưa từng có” là cảnh tượng nào?",
    "options": [
      "Cảnh Huấn Cao cùng các bạn tù bị cùm bởi cái gông nặng.",
      "Cảnh Huấn Cao cho chữ viên quản ngục trong đêm trước ngày ra pháp trường.",
      "Cảnh Huấn Cao mắng quản ngục: “Ta chỉ muốn có một điều. Là nhà ngươi đừng đặt chân vào đây.”",
      "Cảnh Huấn Cao thản nhiên nhận rượu thịt, coi như đó là một việc vẫn làm trong cái hứng sinh bình lúc chưa bị giam cầm."
    ],
    "correctIndex": 1,
    "explanation": "Cảnh cho chữ diễn ra trong nhà tù trước khi Huấn Cao ra pháp trường, tạo nên tình huống khác thường.",
    "hint": "Nhớ sự kiện ở cuối truyện."
  },
  {
    "id": "q030",
    "topicId": "chuyen-de-3",
    "question": "Hát quá giang còn được gọi là điệu hát gì? (trích “Xúy Vân giả dại” – “chèo Kim Nham”)?",
    "options": [
      "Vỉa.",
      "Hát gọi đò.",
      "Hát ngược.",
      "Hát sắp."
    ],
    "correctIndex": 1,
    "explanation": "Hát quá giang còn có tên gọi hát gọi đò theo chú thích của bài học.",
    "hint": "Nhớ tên gọi tương ứng của làn điệu."
  },
  {
    "id": "q031",
    "topicId": "chuyen-de-4",
    "question": "Đáp án nào đúng về tác giả Thân Nhân Trung?",
    "options": [
      "Một danh sĩ thời Hậu Lê, quê ở Bắc Ninh, có đóng góp lớn trong lĩnh vực chính trị, quân sự và đạt được nhiều công lao trong triều đình.",
      "Một danh sĩ người Bắc Giang, đỗ tiến sĩ năm 1469, có nhiều đóng góp lớn trong việc tuyển chọn và đào tạo nhân tài.",
      "Đỗ tiến sĩ năm 1479, có nhiều đóng góp lớn trong việc tuyển chọn và đào tạo nhân tài.",
      "Được vua Lê Nhân Tông cử làm Tao Đàn nguyên súy."
    ],
    "correctIndex": 1,
    "explanation": "Thân Nhân Trung quê Bắc Giang, đỗ tiến sĩ năm 1469 và có đóng góp trong việc tuyển chọn, đào tạo nhân tài.",
    "hint": "Nhớ mốc đỗ tiến sĩ trong tiểu dẫn."
  },
  {
    "id": "q032",
    "topicId": "chuyen-de-2",
    "question": "Trong hai câu thơ sau của bài thơ “Mùa xuân chín” (Hàn Mặc Tử), nhân vật trữ tình được gọi bằng cụm từ nào? / “Khách xa, gặp lúc mùa xuân chín / Lòng trí bâng khuâng sực nhớ làng”",
    "options": [
      "“Khách xa”.",
      "“Chị ấy”.",
      "“Người ngồi dưới trúc”.",
      "“Tiếng ca”."
    ],
    "correctIndex": 0,
    "explanation": "Khách xa là cách gọi nhân vật trữ tình đang xúc động nhớ làng.",
    "hint": "Xác định chủ thể của nỗi nhớ."
  },
  {
    "id": "q033",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), việc lặp lại từ “biết” trong cụm từ “biết giá người, biết trọng người ngay” có tác dụng gì?",
    "options": [
      "Nhấn mạnh sự trân trọng con người và phẩm chất tốt đẹp của viên quản ngục.",
      "Làm nổi bật sự thay đổi đột ngột về địa vị của các nhân vật.",
      "Nhấn mạnh sự sợ hãi của viên quản ngục trước Huấn Cao.",
      "Tạo nhịp điệu dồn dập để miêu tả cảnh nhà lao hỗn loạn."
    ],
    "correctIndex": 0,
    "explanation": "Lặp từ biết nhấn mạnh khả năng nhận ra và trân trọng phẩm chất con người của quản ngục.",
    "hint": "Xác định từ được điệp lại."
  },
  {
    "id": "q034",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), trong cụm từ “đánh thuỳnh một cái”, từ “thuỳnh” có tác dụng gợi tả điều gì?",
    "options": [
      "Là từ tượng thanh, gợi âm thanh nặng, mạnh của chiếc gông va xuống nền đá.",
      "Là từ tượng hình, gợi dáng vẻ chậm chạp của người tù.",
      "Là từ tượng hình, miêu tả sự tối tăm của nhà ngục.",
      "Là từ tượng thanh, thể hiện sự vui mừng của viên quản ngục."
    ],
    "correctIndex": 0,
    "explanation": "Thuỳnh mô phỏng âm thanh mạnh, nặng khi gông va vào nền đá.",
    "hint": "Phân biệt từ tượng thanh và tượng hình."
  },
  {
    "id": "q035",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), “khách xa” và “chị ấy” trong khổ thơ cuối có quan hệ thế nào với dòng hồi tưởng được diễn tả?",
    "options": [
      "“Khách xa” là người nhớ, còn “chị ấy” là người được nhớ đến.",
      "Cả hai đều được nêu là những người đang hát trên đồi.",
      "“Chị ấy” là người kể chuyện, còn “khách xa” là người gánh thóc.",
      "Cả hai đều là tên riêng của hai địa danh."
    ],
    "correctIndex": 0,
    "explanation": "Khách xa là chủ thể nhớ, chị ấy là người xuất hiện trong hồi tưởng.",
    "hint": "Phân biệt chủ thể và đối tượng cảm xúc."
  },
  {
    "id": "q036",
    "topicId": "chuyen-de-2",
    "question": "Hình ảnh mùa xuân trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử) KHÔNG được thể hiện qua những từ ngữ nào sau đây?",
    "options": [
      "“làn nắng ửng”, “khói mơ tan”.",
      "“lấm tấm vàng”, “bóng xuân sang”.",
      "“sóng cỏ xanh tươi”, “mùa xuân chín”.",
      "\"sóng gợn tràng giang\", \"con thuyền xuôi mái nước\""
    ],
    "correctIndex": 3,
    "explanation": "Các hình ảnh sóng gợn tràng giang và con thuyền thuộc Tràng giang, không phải Mùa xuân chín.",
    "hint": "Phân biệt ngữ liệu hai bài thơ."
  },
  {
    "id": "q037",
    "topicId": "chuyen-de-3",
    "question": "Đáp án nào KHÔNG đúng khi đánh giá hành động giả dại của Xúy Vân trong đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\"?",
    "options": [
      "Là lựa chọn giúp Xúy Vân đạt được hạnh phúc bền vững bên Trần Phương.",
      "Phản ánh sự bế tắc của người phụ nữ khi không thể chủ động quyết định hạnh phúc trong xã hội xưa.",
      "Thể hiện mong muốn thoát khỏi cuộc hôn nhân không hạnh phúc.",
      "Cho thấy Xúy Vân đang tìm cách thay đổi hoàn cảnh sống của mình."
    ],
    "correctIndex": 0,
    "explanation": "Hành động giả dại không mang lại hạnh phúc bền vững vì Trần Phương phụ bạc nàng.",
    "hint": "Phân biệt hi vọng và kết quả thực tế."
  },
  {
    "id": "q038",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), lời nhắc “Ai xem bia nên hiểu ý sâu này” được hướng trực tiếp đến đối tượng nào?",
    "options": [
      "Những người đọc hoặc xem tấm bia.",
      "Những người đang chấm thi Đình.",
      "Các sứ thần nước ngoài vừa đến.",
      "Những người tham gia lễ đăng quang."
    ],
    "correctIndex": 0,
    "explanation": "Lời Ai xem bia trực tiếp nhắc những người đọc, xem bia hiểu dụng ý sâu xa.",
    "hint": "Xác định đối tượng được gọi tên."
  },
  {
    "id": "q039",
    "topicId": "chuyen-de-1",
    "question": "Truyện ngắn “Chữ người tử tù” (Nguyễn Tuân) có nhan đề gì khi được in lần đầu vào năm 1939?",
    "options": [
      "Vang bóng một thời.",
      "Giòng chữ cuối cùng.",
      "Một chuyến đi.",
      "Những chiếc ấm đất."
    ],
    "correctIndex": 1,
    "explanation": "Nhan đề ban đầu khi truyện được công bố là Giòng chữ cuối cùng.",
    "hint": "Nhớ tên tác phẩm ở lần in đầu."
  },
  {
    "id": "q040",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\", hai câu hát sau thể hiện ước mơ gì của Xúy Vân? / “Chờ cho bông lúa chín vàng / Để anh đi gặt, để nàng mang cơm”",
    "options": [
      "Một cuộc sống gia đình bình dị, vợ chồng yêu thương, cùng lao động.",
      "Một cuộc sống tự do, không cần gia đình.",
      "Một cuộc sống giàu sang, sung túc.",
      "Một cuộc sống có địa vị cao trong xã hội."
    ],
    "correctIndex": 0,
    "explanation": "Hình ảnh chồng gặt lúa, vợ mang cơm thể hiện ước mơ gia đình bình dị, cùng lao động.",
    "hint": "Chú ý hai hoạt động bổ sung cho nhau."
  },
  {
    "id": "q041",
    "topicId": "chuyen-de-4",
    "question": "Ở phần đầu của văn bản “Hiền tài là nguyên khí của quốc gia”, Thân Nhân Trung có viết: “Tôi dẫu nông cạn vụng về, nhưng đâu dám từ chối, xin kính cẩn chắp tay cúi đầu mà làm bài kí rằng:…”. Câu văn này cho thấy thái độ gì của người viết?",
    "options": [
      "Sự hống hách.",
      "Sự tự tin.",
      "Sự tự ti.",
      "Sự khiêm tốn."
    ],
    "correctIndex": 3,
    "explanation": "Cách tự nhận nông cạn, vụng về và thái độ kính cẩn cho thấy sự khiêm tốn của người viết.",
    "hint": "Nhận diện cách xưng hô và tự đánh giá."
  },
  {
    "id": "q042",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), lời khuyên của Huấn Cao dành cho viên quản ngục: “Ở đây lẫn lộn. Ta khuyên thầy Quản nên thay chốn ở đi. Chỗ này không phải là nơi để treo một bức lụa trắng trẻo với những nét chữ vuông vắn tươi tắn nó nói lên những cái hoài bão tung hoành của một đời con người.” có ý nghĩa gì?",
    "options": [
      "Cái đẹp chỉ có thể sản sinh ở nơi đất chết, nơi tội ác ngự trị và có thể hòa lẫn với cái xấu cái ác.",
      "Người ta chỉ xứng đáng được thưởng thức cái đẹp khi có nhiều tiền bạc, của cải.",
      "Cái đẹp có thể sản sinh ở nơi đất chết, nơi tội ác ngự trị nhưng không thể sống chung với cái xấu cái ác; người ta chỉ xứng đáng được thưởng thức cái đẹp khi giữ được thiên lương trong sáng.",
      "Người không sáng tạo ra cái đẹp thì không có quyền được hưởng cái đẹp."
    ],
    "correctIndex": 2,
    "explanation": "Lời khuyên gắn việc thưởng thức cái đẹp với bảo vệ thiên lương và tránh môi trường làm tha hóa con người.",
    "hint": "Liên hệ cái đẹp với đạo đức."
  },
  {
    "id": "q043",
    "topicId": "chuyen-de-2",
    "question": "Điền từ còn thiếu vào chỗ trống theo đúng thứ tự sắp xếp trong câu: “Thơ mới đánh dấu sự chấm dứt của mười thế kỉ thơ ca …, đưa thơ Việt Nam vào quỹ đạo …”. (Sách giáo khoa Ngữ văn 10, Kết nối tri thức với cuộc sống, tập 1, Nhà xuất bản Giáo dục Việt Nam).",
    "options": [
      "hiện đại – trung đại.",
      "đương đại – hiện đại.",
      "trung đại – hiện đại.",
      "trung đại – đương đại."
    ],
    "correctIndex": 2,
    "explanation": "Thơ mới đánh dấu bước chuyển từ thơ ca trung đại sang quỹ đạo hiện đại.",
    "hint": "Nhớ hai giai đoạn lịch sử văn học."
  },
  {
    "id": "q044",
    "topicId": "chuyen-de-4",
    "question": "Văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung) được trích từ tác phẩm nào?",
    "options": [
      "Bài kí đề danh Tiến sĩ khoa Nhâm Tuất niên hiệu Đại Bảo thứ ba (1442).",
      "Bình Ngô đại cáo.",
      "Đại Việt sử kí toàn thư.",
      "Lam Sơn thực lục."
    ],
    "correctIndex": 0,
    "explanation": "Văn bản trích Bài kí đề danh Tiến sĩ khoa Nhâm Tuất niên hiệu Đại Bảo thứ ba.",
    "hint": "Nhớ xuất xứ bài kí."
  },
  {
    "id": "q045",
    "topicId": "chuyen-de-4",
    "question": "Đáp án nào KHÔNG ĐÚNG về văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung)?",
    "options": [
      "Được trích từ “Bài kí đề danh tiến sĩ khoa Nhâm Tuất niên hiệu Đại Bảo thứ ba” (1442).",
      "Do tiến sĩ Thân Nhân Trung viết năm 1484 thời Đại Bảo.",
      "Trước đoạn trích này, tác giả nêu chủ trương bồi dưỡng, trọng dụng hiền tài của các triều vua Lê.",
      "Sau đoạn trích này là danh sách 33 vị đỗ tiến sĩ khoa Nhâm Tuất (1442)."
    ],
    "correctIndex": 1,
    "explanation": "Năm 1484 thuộc thời Hồng Đức, không phải niên hiệu Đại Bảo; khoa thi Nhâm Tuất diễn ra năm 1442.",
    "hint": "Phân biệt năm tổ chức khoa thi và năm dựng bia."
  },
  {
    "id": "q046",
    "topicId": "chuyen-de-3",
    "question": "Từ bi kịch của Xúy Vân trong đoạn trích “Xúy Vân giả dại” (trích chèo Kim Nham), bài học nào phù hợp nhất về việc xây dựng hạnh phúc hôn nhân hiện nay?",
    "options": [
      "Chấp nhận mọi cuộc hôn nhân do người khác sắp đặt để giữ gìn danh tiếng gia đình.",
      "Che giấu mâu thuẫn trong hôn nhân để tránh sự phán xét của cộng đồng.",
      "Theo đuổi hạnh phúc cá nhân bằng mọi cách, bất kể trách nhiệm đối với người khác.",
      "Tôn trọng quyền lựa chọn hôn nhân, biết đối thoại và có trách nhiệm với bản thân, người khác."
    ],
    "correctIndex": 3,
    "explanation": "Bài học phù hợp là tôn trọng lựa chọn hôn nhân, đối thoại và chịu trách nhiệm với bản thân, người khác.",
    "hint": "Liên hệ bi kịch với cách ứng xử có trách nhiệm."
  },
  {
    "id": "q047",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), vì sao Huấn Cao cho rằng việc cho chữ chỉ dành cho người tri kỉ?",
    "options": [
      "Vì với Huấn Cao, chữ là sự gửi gắm tài năng, tâm hồn và những hoài bão lớn lao, nên không thể đem cho tùy tiện.",
      "Vì Huấn Cao muốn dùng chữ để đổi lấy những đặc quyền trong nhà lao.",
      "Vì Huấn Cao cho rằng người không có địa vị xã hội thì không xứng đáng nhận chữ.",
      "Vì Huấn Cao chỉ viết chữ khi có người trả một khoản tiền tương xứng."
    ],
    "correctIndex": 0,
    "explanation": "Chữ đối với Huấn Cao mang giá trị tinh thần, chỉ dành cho người xứng đáng và tri kỉ.",
    "hint": "Xem quan niệm cho chữ của Huấn Cao."
  },
  {
    "id": "q048",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), màu sắc của tà áo được miêu tả trong khổ thơ đầu là màu gì?",
    "options": [
      "Màu vàng.",
      "Màu trắng.",
      "Màu biếc.",
      "Màu hồng."
    ],
    "correctIndex": 2,
    "explanation": "Tà áo được miêu tả là tà áo biếc ở khổ thơ đầu.",
    "hint": "Đọc lại câu thơ có hình ảnh gió."
  },
  {
    "id": "q049",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), đáp án nào dưới đây thể hiện tài viết chữ đẹp của nhân vật Huấn Cao?",
    "options": [
      "“Hay là cái người mà vùng tỉnh Sơn ta vẫn khen cái tài viết chữ rất nhanh và rất đẹp đó không?”.",
      "“Chữ ông Huấn Cao đẹp lắm, vuông lắm”.",
      "“Có được chữ ông Huấn mà treo, là có một vật báu trên đời”.",
      "Tất cả các đáp án đều đúng."
    ],
    "correctIndex": 3,
    "explanation": "Cả ba lời dẫn đều trực tiếp hoặc gián tiếp khẳng định tài viết chữ và giá trị chữ của Huấn Cao.",
    "hint": "Đọc đủ ba phương án trước khi chọn."
  },
  {
    "id": "q050",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), để giữ vững vận nước, các bậc đế vương thánh minh chăm lo điều gì?",
    "options": [
      "Xây dựng nhân tài, bồi đắp nguyên khí.",
      "Mở rộng bờ cõi.",
      "Tăng thuế để đầy ngân khố.",
      "Xây dựng cung điện nguy nga."
    ],
    "correctIndex": 0,
    "explanation": "Các bậc đế vương chú trọng xây dựng nhân tài và bồi đắp nguyên khí để giữ vững vận nước.",
    "hint": "Tìm hành động của người trị nước."
  },
  {
    "id": "q051",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích “Xúy Vân giả dại” trích “chèo Kim Nham”, điều gì đã tạo nên mâu thuẫn trong tâm trạng nhân vật Xúy Vân?",
    "options": [
      "Mâu thuẫn giữa tình yêu và lòng hiếu thảo.",
      "Mâu thuẫn giữa khát vọng tình yêu và chuẩn mực đạo đức.",
      "Mâu thuẫn giữa tình yêu và vật chất.",
      "Mâu thuẫn giữa hôn nhân và sự giàu sang."
    ],
    "correctIndex": 1,
    "explanation": "Xúy Vân giằng xé giữa mong muốn tình yêu riêng và những chuẩn mực đạo đức ràng buộc nàng.",
    "hint": "Nhận diện hai phía của mâu thuẫn nội tâm."
  },
  {
    "id": "q052",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), từ “sĩ phu” trong câu “rèn giũa danh tiếng cho sĩ phu” dùng để chỉ tầng lớp nào?",
    "options": [
      "Người trí thức.",
      "Những người chuyên canh giữ biên giới.",
      "Những người chuyên mua bán hàng hóa.",
      "Những người làm nghề khai thác khoáng sản."
    ],
    "correctIndex": 0,
    "explanation": "Sĩ phu là tầng lớp trí thức, người có học trong xã hội xưa.",
    "hint": "Đọc từ trong văn cảnh nói về kẻ sĩ."
  },
  {
    "id": "q053",
    "topicId": "chuyen-de-3",
    "question": "Khát vọng tình yêu và hạnh phúc của Xúy Vân (Trong đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\") có đặc điểm gì?",
    "options": [
      "Bình dị, chính đáng nhưng khó thực hiện trong hoàn cảnh xã hội đương thời.",
      "Chỉ hướng đến tiền bạc và địa vị.",
      "Không liên quan đến cuộc sống gia đình.",
      "Hoàn toàn không có cơ sở trong tâm lí nhân vật."
    ],
    "correctIndex": 0,
    "explanation": "Mong muốn yêu thương và hạnh phúc gia đình là chính đáng nhưng bị hoàn cảnh xã hội cản trở.",
    "hint": "Phân biệt bản chất khát vọng và khả năng thực hiện."
  },
  {
    "id": "q054",
    "topicId": "chuyen-de-1",
    "question": "Đáp án nào đúng về quê hương của Nguyễn Tuân?",
    "options": [
      "Quê ở làng Nhân Mục, nay thuộc quận Thanh Xuân, thành phố Hải Dương.",
      "Quê ở làng Nhân Mục, nay thuộc quận Thanh Trì, thành phố Hải Dương.",
      "Quê ở làng Nhân Mục, nay thuộc quận Thanh Xuân, thành phố Hà Nội.",
      "Quê ở làng Thanh Xuân, nay thuộc quận Thanh Xuân, thành phố Hà Nội."
    ],
    "correctIndex": 2,
    "explanation": "Quê Nguyễn Tuân là làng Nhân Mục, thuộc Hà Nội theo địa danh trong tài liệu.",
    "hint": "Nhớ phần tiểu dẫn tác giả."
  },
  {
    "id": "q055",
    "topicId": "chuyen-de-2",
    "question": "Bài thơ “Mùa xuân chín” (Hàn Mặc Tử) được viết theo thể thơ nào?",
    "options": [
      "Năm chữ.",
      "Lục bát.",
      "Bảy chữ.",
      "Tám chữ."
    ],
    "correctIndex": 2,
    "explanation": "Các dòng thơ chủ yếu có bảy tiếng, xác định thể thơ bảy chữ.",
    "hint": "Đếm số tiếng trong một dòng thơ."
  },
  {
    "id": "q056",
    "topicId": "chuyen-de-3",
    "question": "Đáp án nào không chính xác về nội dung của đoạn trích “Xúy Vân giả dại” trích chèo Kim Nham?",
    "options": [
      "Đoạn trích đã khắc họa thành công hình tượng giả điên của nhân vật Xúy Vân.",
      "Từ hoàn cảnh của Xúy Vân, giúp người đọc hình dung được hoàn cảnh và thân phận của người phụ nữ thời xưa.",
      "Đoạn trích mang đến tiếng cười châm biếm sâu cay của tác giả dân gian với những tệ nạn, thói hư tật xấu trong xã hội xưa.",
      "Bộc lộ niềm cảm thông đối với người phụ nữ trong xã hội nam quyền xưa."
    ],
    "correctIndex": 2,
    "explanation": "Trọng tâm đoạn trích là bi kịch và nội tâm Xúy Vân, không phải châm biếm các tệ nạn xã hội.",
    "hint": "Chú ý yêu cầu chọn nhận định không chính xác."
  },
  {
    "id": "q057",
    "topicId": "chuyen-de-4",
    "question": "Mục đích của thể loại văn bia là gì?",
    "options": [
      "Vạch trần những kẻ bán nước và cướp nước trong lịch sử từ xưa đến nay.",
      "Thờ cúng những người đã hi sinh cho công cuộc giữ nước và dựng nước của dân tộc.",
      "Ghi chép những sự kiện quan trọng hoặc tên tuổi, sự nghiệp của những người có công đức lớn để lưu truyền hậu thế.",
      "Tôn vinh những người phụ nữ có công trong việc dựng nước và giữ nước của dân tộc."
    ],
    "correctIndex": 2,
    "explanation": "Văn bia ghi lại sự kiện, tên tuổi hoặc công đức nhằm lưu truyền cho đời sau.",
    "hint": "Nhớ chức năng của thể loại."
  },
  {
    "id": "q058",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích “Xúy Vân giả dại” (trích chèo Kim Nham), việc đặt những hình ảnh đảo lộn quy luật tự nhiên trong lời hát ngược bên cạnh hình ảnh lao động bình dị “Để anh đi gặt, để nàng mang cơm” giúp người đọc nhận ra điều gì?",
    "options": [
      "Sự khác biệt giữa biểu hiện giả dại bên ngoài và những khát vọng chân thực, tỉnh táo bên trong nhân vật.",
      "Xúy Vân hoàn toàn mất khả năng nhận thức về cuộc sống và những người xung quanh.",
      "Những khát vọng về hạnh phúc gia đình của Xúy Vân cũng phi lí như các hình ảnh trong lời hát ngược.",
      "Những lời hát của Xúy Vân chỉ nhằm tạo tiếng cười, không có ý nghĩa thể hiện nội tâm."
    ],
    "correctIndex": 0,
    "explanation": "Sự tương phản giữa lời hát ngược và ước mơ bình dị cho thấy biểu hiện giả dại che giấu khát vọng tỉnh táo.",
    "hint": "Đối chiếu biểu hiện bên ngoài với nội tâm."
  },
  {
    "id": "q059",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), từ “mệnh mạch” trong cụm “củng cố mệnh mạch cho nhà nước” có nghĩa là gì?",
    "options": [
      "Vận mệnh của đất nước.",
      "Đường giao thông nối các địa phương.",
      "Hệ thống sông ngòi trong lãnh thổ.",
      "Tên gọi một chức quan trong triều đình."
    ],
    "correctIndex": 0,
    "explanation": "Mệnh mạch trong văn cảnh chỉ vận mệnh, sự sống còn của nhà nước.",
    "hint": "Liên hệ cụm củng cố mệnh mạch."
  },
  {
    "id": "q060",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), sở nguyện cả đời của nhân vật viên quản ngục là gì?",
    "options": [
      "Trở thành viên quan coi ngục có tiếng bậc nhất tỉnh Sơn.",
      "Được giàu sang phú quý, thăng quan tiến chức.",
      "Một ngày kia được treo ở nhà riêng của mình một đôi câu đối do chính tay ông Huấn Cao viết.",
      "Được Huấn Cao công nhận tài năng, đức độ."
    ],
    "correctIndex": 2,
    "explanation": "Quản ngục ao ước có đôi câu đối do chính Huấn Cao viết, thể hiện niềm say mê cái đẹp.",
    "hint": "Phân biệt sở nguyện tinh thần và lợi ích vật chất."
  },
  {
    "id": "q061",
    "topicId": "chuyen-de-2",
    "question": "Đọc hai khổ thơ sau trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử) và cho biết: Sự kết hợp giữa các từ ngữ, hình ảnh gợi ánh sáng và màu sắc (“nắng ửng”, “lấm tấm vàng”, “tà áo biếc”, “sóng cỏ xanh tươi”) ở hai khổ thơ tạo nên hiệu quả nghệ thuật gì? / Khổ 1: / “Trong làn nắng ửng khói mơ tan / Đôi mái nhà tranh lấm tấm vàng / Sột soạt gió trêu tà áo biếc / Trên giàn thiên lí. Bóng xuân sang.” / Khổ 2: / “Sóng cỏ xanh tươi gợn tới trời. / Bao cô thôn nữ hát trên đồi / - Ngày mai trong đám xuân xanh ấy, / Có kẻ theo chồng, bỏ cuộc chơi.”",
    "options": [
      "Tạo nên một bức tranh xuân rực rỡ, hài hòa, tràn đầy ánh sáng và sức sống tươi trẻ.",
      "Tạo cảm giác chói chang, gắt gỏng của cái nắng mùa hạ.",
      "Gợi sự lạnh lẽo, thê lương của cảnh vật mùa đông.",
      "Bộc lộ sự u uất, u tối trong tâm trạng nhà thơ."
    ],
    "correctIndex": 0,
    "explanation": "Ánh nắng cùng các sắc vàng, biếc, xanh tạo nên bức tranh hài hòa, rực rỡ và giàu sức sống.",
    "hint": "Tổng hợp hiệu quả của màu sắc, ánh sáng."
  },
  {
    "id": "q062",
    "topicId": "chuyen-de-2",
    "question": "Đâu là đáp án đúng về nội dung trong khổ thơ dưới đây của bài thơ “Mùa xuân chín” (Hàn Mặc Tử)? / “Trong làn nắng ửng: khói mơ tan/ / Đôi mái nhà tranh lấm tấm vàng / / Sột soạt gió trêu tà áo biếc / / Trên giàn thiên lý. Bóng xuân sang.”",
    "options": [
      "Đoạn thơ là những cảm xúc của tác giả về cảnh sắc thiên nhiên mùa xuân ở quê hương thật đẹp và yên bình.",
      "Đoạn thơ miêu tả những âm thanh trong trẻo từ giọng nói của cô gái.",
      "Đoạn thơ thể hiện niềm nhớ thương da diết của nhà thơ với quê hương.",
      "Đoạn thơ thể hiện nỗi đau đớn, tuyệt vọng của nhà thơ trước căn bệnh hiểm nghèo."
    ],
    "correctIndex": 0,
    "explanation": "Nắng, mái tranh, gió và giàn thiên lí tạo nên cảnh xuân làng quê tươi đẹp, yên bình.",
    "hint": "Tổng hợp các hình ảnh trong khổ thơ đầu."
  },
  {
    "id": "q063",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), kẻ sĩ được các vị vua anh minh ban ân gì?",
    "options": [
      "Cho khoa danh, nêu tên ở tháp Nhạn.",
      "Ban danh hiệu Long hổ, bày tiệc Văn hỉ.",
      "Đề cao chức tước và cấp bậc.",
      "Tất cả các đáp án đều đúng."
    ],
    "correctIndex": 3,
    "explanation": "Văn bản liệt kê cả khoa danh, tước trật, tháp Nhạn, danh hiệu Long hổ và tiệc Văn hỉ.",
    "hint": "Đối chiếu từng hình thức ban ân."
  },
  {
    "id": "q064",
    "topicId": "chuyen-de-1",
    "question": "Đáp án nào dưới đây không đúng về nội dung của truyện ngắn “Chữ người tử tù” (Nguyễn Tuân)?",
    "options": [
      "Ngợi ca Huấn Cao – một vị tướng tài giỏi khát khao giết giặc lập công, tận trung với triều đình phong kiến nhà Nguyễn.",
      "Ca ngợi cái đẹp tỏa ra từ “thiên lương” con người.",
      "Ngợi ca Huấn Cao – một con người tài hoa, có cái tâm trong sáng, khí phách hiên ngang.",
      "Thể hiện quan niệm của nhà văn về cái đẹp, khẳng định sức mạnh và sự bất tử của cái đẹp đồng thời bộc lộ lòng yêu nước thầm kín."
    ],
    "correctIndex": 0,
    "explanation": "Huấn Cao chống lại triều đình chứ không phải vị tướng tận trung với triều đình nhà Nguyễn.",
    "hint": "Chú ý yêu cầu chọn nhận định không đúng."
  },
  {
    "id": "q065",
    "topicId": "chuyen-de-2",
    "question": "Đâu KHÔNG PHẢI là đặc sắc nghệ thuật của bài thơ “Mùa xuân chín” (Hàn Mặc Tử)?",
    "options": [
      "Bài thơ nổi bật với bút pháp gợi tả.",
      "Ngôn ngữ tinh tế, giàu liên tưởng.",
      "Xây dựng tính cách nhân vật độc đáo.",
      "Các hình ảnh thơ biểu hiện nội tâm."
    ],
    "correctIndex": 2,
    "explanation": "Xây dựng tính cách nhân vật là thủ pháp nổi bật của tự sự, không phải đặc sắc chính của bài thơ trữ tình này.",
    "hint": "Phân biệt nghệ thuật thơ và truyện."
  },
  {
    "id": "q066",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), vì sao tác giả đặt cạnh trường hợp người đỗ đạt góp công trị nước với trường hợp người đỗ đạt nhận hối lộ?",
    "options": [
      "Để làm rõ những hành vi đáng noi theo và những hành vi cần tránh.",
      "Để khẳng định mọi người đỗ đạt đều làm việc xấu.",
      "Để chứng minh người từng làm chính sự đều nhận hối lộ.",
      "Để kết luận học vấn hoàn toàn không liên quan đến trách nhiệm cá nhân."
    ],
    "correctIndex": 0,
    "explanation": "Đặt hai kiểu người cạnh nhau giúp nêu gương tốt và răn ngừa hành vi xấu.",
    "hint": "Nhận diện mục đích đối chiếu dẫn chứng."
  },
  {
    "id": "q067",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), việc dựng bia đề danh khác với những ân huệ triều đình ban trước đó ở điểm nào?",
    "options": [
      "Có tác dụng lưu danh lâu dài và khích lệ cả những người đời sau.",
      "Chỉ dành cho người đỗ đầu.",
      "Nhằm mục đích trang trí, thu hút người tham quan.",
      "Chỉ có giá trị đối với triều đình, không có giá trị với người tài."
    ],
    "correctIndex": 0,
    "explanation": "Bia đá giúp lưu danh bền lâu và tác động tới cả những người đời sau.",
    "hint": "Chú ý đặc điểm lưu truyền của văn bia."
  },
  {
    "id": "q068",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), cách kết hợp “Tiếng ca vắt vẻo lưng chừng núi” gợi cảm nhận nào về âm thanh?",
    "options": [
      "Tiếng hát như lơ lửng, ngân vang giữa khoảng không.",
      "Tiếng hát phát ra từ đáy sông sâu.",
      "Tiếng hát tắt hẳn trước khi vọng đi.",
      "Tiếng hát bị tiếng sấm che lấp."
    ],
    "correctIndex": 0,
    "explanation": "Vắt vẻo khiến tiếng ca hiện lên như đang lơ lửng, ngân vang giữa núi đồi.",
    "hint": "Chú ý cách miêu tả âm thanh bằng vị trí."
  },
  {
    "id": "q069",
    "topicId": "chuyen-de-2",
    "question": "Từ “chín” trong nhan đề bài thơ “Mùa xuân chín” (Hàn Mặc Tử) mang ý nghĩa chủ yếu nào?",
    "options": [
      "Chỉ trạng thái mùa xuân đang ở độ rực rỡ, tràn đầy và viên mãn nhất.",
      "Chỉ sự kết thúc, tàn phai hoàn toàn của mùa xuân.",
      "Chỉ sự chín mọng của các loại cây trái trong vườn xuân.",
      "Chỉ sự trưởng thành về độ tuổi của các cô thôn nữ."
    ],
    "correctIndex": 0,
    "explanation": "Chín gợi mùa xuân ở độ đầy đặn, rực rỡ và viên mãn.",
    "hint": "Hiểu nghĩa chuyển của từ trong nhan đề."
  },
  {
    "id": "q070",
    "topicId": "chuyen-de-1",
    "question": "Truyện ngắn “Chữ người tử tù” (Nguyễn Tuân) được trích trong tác phẩm nào?",
    "options": [
      "“Một chuyến đi”.",
      "“Vang bóng một thời”.",
      "“Thiếu quê hương”.",
      "“Cô Tô”."
    ],
    "correctIndex": 1,
    "explanation": "Chữ người tử tù được in trong tập Vang bóng một thời.",
    "hint": "Phân biệt tên truyện và tên tập truyện."
  },
  {
    "id": "q071",
    "topicId": "chuyen-de-3",
    "question": "Xác định tên gọi của điệu hát chèo “thường có tiết tấu tươi vui, rộn ràng” (trích “Xúy Vân giả dại” – “chèo Kim Nham”)?",
    "options": [
      "Nói lệch.",
      "Hát sắp.",
      "Hát ngược.",
      "Vỉa."
    ],
    "correctIndex": 1,
    "explanation": "Hát sắp là điệu hát có tiết tấu tươi vui, rộn ràng theo chú thích bài học.",
    "hint": "Xem bảng chú thích các làn điệu chèo."
  },
  {
    "id": "q072",
    "topicId": "chuyen-de-3",
    "question": "Trong lời hát “Tôi chắp tay lạy bạn đừng cười” của nhân vật Xúy Vân (đoạn trích “Xúy Vân giả dại”, trích chèo Kim Nham), từ “đừng” trực tiếp thể hiện ý nghĩa gì?",
    "options": [
      "Khẳng định một sự việc đã xảy ra.",
      "Bộc lộ sự nghi vấn về một sự việc.",
      "Thông báo một hành động sẽ diễn ra.",
      "Bày tỏ lời cầu khiến, mong người khác không thực hiện một hành động."
    ],
    "correctIndex": 3,
    "explanation": "Đừng là từ cầu khiến, biểu thị mong muốn người nghe không thực hiện hành động cười.",
    "hint": "Phân biệt cầu khiến, nghi vấn và trần thuật."
  },
  {
    "id": "q073",
    "topicId": "chuyen-de-2",
    "question": "Đáp án nào đúng nhất về nội dung của bài thơ “Mùa xuân chín” (Hàn Mặc Tử)?",
    "options": [
      "Bài thơ là bức tranh thiên nhiên tươi đẹp lúc mùa đông.",
      "Bài thơ là bức tranh thiên nhiên và con người tươi đẹp lúc mùa hạ.",
      "Bài thơ khắc họa bức tranh thiên nhiên, con người tươi đẹp và thể hiện tình cảm yêu mến của nhà thơ.",
      "Bài thơ thể hiện tình cảm nhớ quê hương da diết của tác giả."
    ],
    "correctIndex": 2,
    "explanation": "Bài thơ tái hiện vẻ đẹp mùa xuân, con người và tình cảm yêu mến, nhớ thương của nhân vật trữ tình.",
    "hint": "Chọn nhận định bao quát cả cảnh và tình."
  },
  {
    "id": "q074",
    "topicId": "chuyen-de-3",
    "question": "Đoạn trích “Xúy Vân giả dại” thuộc thể loại gì?",
    "options": [
      "Cải lương.",
      "Kịch nói.",
      "Tuồng cổ.",
      "Chèo."
    ],
    "correctIndex": 3,
    "explanation": "Đoạn trích thuộc chèo, có sự phối hợp lời hát, diễn xuất và tích trò.",
    "hint": "Nhớ đặc trưng thể loại sân khấu dân gian."
  },
  {
    "id": "q075",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), từ láy “vắt vẻo” trong câu thơ “Tiếng ca vắt vẻo lưng chừng núi” được dùng để miêu tả đối tượng nào?",
    "options": [
      "Tiếng ca.",
      "Bóng cây trúc.",
      "Dòng sông.",
      "Ánh nắng."
    ],
    "correctIndex": 0,
    "explanation": "Vắt vẻo bổ nghĩa cho tiếng ca, giúp hình dung âm thanh như có vị trí trong không gian.",
    "hint": "Xác định đối tượng được miêu tả."
  },
  {
    "id": "q076",
    "topicId": "chuyen-de-3",
    "question": "Chèo là loại hình nghệ thuật sân khấu dân gian phổ biến ở vùng nào nước ta?",
    "options": [
      "Đồng bằng Bắc Bộ.",
      "Đồng bằng Nam Bộ.",
      "Tây Nguyên.",
      "Nam Trung Bộ."
    ],
    "correctIndex": 0,
    "explanation": "Chèo là nghệ thuật sân khấu dân gian phổ biến ở đồng bằng Bắc Bộ.",
    "hint": "Nhớ không gian văn hóa của chèo."
  },
  {
    "id": "q077",
    "topicId": "chuyen-de-1",
    "question": "Đáp án nào sau đây không phải sáng tác của Nguyễn Tuân?",
    "options": [
      "“Vang bóng một thời”.",
      "“Thiếu quê hương”.",
      "“Sông Đà”.",
      "“Tản Viên từ Phán sự lục”."
    ],
    "correctIndex": 3,
    "explanation": "Tản Viên từ Phán sự lục thuộc sáng tác của Nguyễn Dữ, không phải Nguyễn Tuân.",
    "hint": "Phân biệt tác giả văn học trung đại và hiện đại."
  },
  {
    "id": "q078",
    "topicId": "chuyen-de-3",
    "question": "Nhận xét nào sau đây thể hiện đúng nhất giá trị nhân đạo của đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\"?",
    "options": [
      "Cảm thông với khát vọng hạnh phúc và những đau khổ, bế tắc của người phụ nữ trong xã hội phong kiến.",
      "Cho rằng người phụ nữ phải từ bỏ hoàn toàn hạnh phúc cá nhân.",
      "Khẳng định mọi hành động của nhân vật đều đúng đắn.",
      "Tố cáo lễ giáo phong kiến nhưng xem nhẹ những khát vọng và bi kịch của nhân vật."
    ],
    "correctIndex": 0,
    "explanation": "Giá trị nhân đạo nằm ở sự cảm thông với nỗi đau và khát vọng hạnh phúc của người phụ nữ.",
    "hint": "Phân biệt cảm thông với phán xét đơn thuần."
  },
  {
    "id": "q079",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), vì sao Huấn Cao đồng ý tặng chữ cho viên quản ngục?",
    "options": [
      "Vì Huấn Cao “cảm cái tấm lòng biệt nhỡn liên tài” của viên quản ngục.",
      "Vì Huấn Cao muốn trả ơn sự biệt đãi của viên quản ngục.",
      "Vì Huấn Cao sợ quyền lực của viên quản ngục.",
      "Vì quản ngục là bạn thân của Huấn Cao."
    ],
    "correctIndex": 0,
    "explanation": "Huấn Cao cho chữ vì nhận ra tấm lòng quý trọng người tài của quản ngục, không vì vật chất hay quyền lực.",
    "hint": "Nhớ nguyên nhân thay đổi thái độ."
  },
  {
    "id": "q080",
    "topicId": "chuyen-de-4",
    "question": "Đáp án nào nêu đúng luận đề của văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung)?",
    "options": [
      "Bàn về vai trò đặc biệt quan trọng của hiền tài đối với đất nước.",
      "Tôn vinh và ca ngợi vẻ đẹp ngoại hình của hiền tài.",
      "Phê phán xã hội không coi trọng hiền tài và chỉ ra hệ lụy của việc thiếu hiền tài.",
      "Nhắn gửi thông điệp: xã hội chỉ cần coi trọng việc chữ nghĩa."
    ],
    "correctIndex": 0,
    "explanation": "Luận đề trung tâm là vai trò có tính sống còn của hiền tài đối với quốc gia.",
    "hint": "Dựa vào nhan đề và câu mở đầu."
  },
  {
    "id": "q081",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), lời nói “Kẻ mê muội này xin bái lĩnh” là của nhân vật nào?",
    "options": [
      "Huấn Cao.",
      "Thầy thơ lại.",
      "Một người tử tù.",
      "Viên quản ngục."
    ],
    "correctIndex": 3,
    "explanation": "Viên quản ngục nói lời bái lĩnh khi tiếp nhận lời khuyên của Huấn Cao.",
    "hint": "Nhớ người nói ở cuối truyện."
  },
  {
    "id": "q082",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), từ “nguyên khí” có ý nghĩa là gì?",
    "options": [
      "Chất quan trọng ảnh hưởng trực tiếp đến việc sống còn của sự vật.",
      "Chất làm nên cơ sở tồn tại và phát triển của một hiện tượng sống cụ thể hoặc của đất nước, xã hội.",
      "Chất có sẵn trong tự nhiên làm đẹp cho quang cảnh của đất nước.",
      "Chất giúp cho sự vật phát triển một cách tự nhiên, khỏe mạnh."
    ],
    "correctIndex": 1,
    "explanation": "Nguyên khí là yếu tố nền tảng cho sự tồn tại và phát triển, trong văn bản gắn với vận nước.",
    "hint": "Hiểu nghĩa trong quan hệ quốc gia."
  },
  {
    "id": "q083",
    "topicId": "chuyen-de-3",
    "question": "Trong hai câu hát sau của đoạn trích “Xúy Vân giả dại” (trích chèo Kim Nham): / “Chờ cho bông lúa chín vàng / Để anh đi gặt, để nàng mang cơm” / Việc lặp lại từ “để” có tác dụng gì?",
    "options": [
      "Nhấn mạnh sự đối lập trong công việc của hai nhân vật.",
      "Tạo kết cấu song hành, làm nổi bật sự gắn bó giữa hai con người trong lao động và đời sống gia đình.",
      "Thể hiện sự bất bình của Xúy Vân trước công việc đồng áng.",
      "Nhấn mạnh sự tách biệt giữa cuộc sống của người chồng và người vợ."
    ],
    "correctIndex": 1,
    "explanation": "Hai vế lặp để tạo thế song hành giữa việc chồng gặt và vợ mang cơm, gợi sự gắn bó gia đình.",
    "hint": "Chú ý kết cấu lặp và hai hành động tương ứng."
  },
  {
    "id": "q084",
    "topicId": "chuyen-de-1",
    "question": "Nguyễn Tuân là tác giả có đóng góp lớn cho nền văn xuôi Việt Nam hiện đại đặc biệt ở hai thể loại nào?",
    "options": [
      "Thơ Đường và truyện ngắn.",
      "Truyện ngắn và tùy bút.",
      "Phóng sự và kịch.",
      "Kịch và truyện ngắn."
    ],
    "correctIndex": 1,
    "explanation": "Truyện ngắn và tùy bút là hai thể loại tiêu biểu cho đóng góp văn xuôi của Nguyễn Tuân.",
    "hint": "Nhớ sở trường sáng tác của nhà văn."
  },
  {
    "id": "q085",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\", đặc điểm nổi bật trong nghệ thuật diễn tả tâm trạng Xúy Vân là gì?",
    "options": [
      "Đan xen lời hát tỉnh táo với lời hát ngô nghê, điên dại.",
      "Chỉ tập trung miêu tả ngoại hình nhân vật.",
      "Chỉ sử dụng lời kể để miêu tả tâm lí.",
      "Chỉ sử dụng hành động, không sử dụng lời hát."
    ],
    "correctIndex": 0,
    "explanation": "Lời tỉnh táo đan xen lời ngô nghê, điên dại làm hiện lên diễn biến tâm trạng phức tạp.",
    "hint": "Quan sát sự chuyển đổi giữa các kiểu lời hát."
  },
  {
    "id": "q086",
    "topicId": "chuyen-de-2",
    "question": "Tên khai sinh của nhà thơ Hàn Mặc Tử là gì?",
    "options": [
      "Nguyễn Trọng Trí.",
      "Nguyễn Đình Lễ.",
      "Nguyễn Sen.",
      "Trần Hữu Tri."
    ],
    "correctIndex": 0,
    "explanation": "Tên khai sinh của Hàn Mặc Tử là Nguyễn Trọng Trí.",
    "hint": "Nhớ thông tin tiểu dẫn tác giả."
  },
  {
    "id": "q087",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), sở thích chơi chữ của viên quản ngục cho thấy ông là người như thế nào?",
    "options": [
      "Một con người biết trân trọng cái đẹp và hướng tới những giá trị tinh thần thanh cao.",
      "Một người thích phô trương quyền lực và muốn dùng nghệ thuật để khẳng định địa vị.",
      "Một người say mê vật chất và coi những bức chữ đẹp là món đồ có giá trị mua bán.",
      "Một người muốn dùng chữ đẹp như phương tiện để tạo ảnh hưởng với cấp trên."
    ],
    "correctIndex": 0,
    "explanation": "Thú chơi chữ cho thấy quản ngục hướng về giá trị tinh thần và biết quý trọng nghệ thuật.",
    "hint": "Không đồng nhất nghề nghiệp với nhân cách."
  },
  {
    "id": "q088",
    "topicId": "chuyen-de-1",
    "question": "Điền từ vào chỗ trống trong đoạn văn sau: “ “Chữ người tử tù” được in lần đầu trên … (số 1, năm 1939) với nhan đề “Giòng chữ cuối cùng”, được in lại trong tập truyện ngắn … của Nguyễn Tuân”. (Sách giáo khoa Ngữ văn 10, tập một, Kết nối tri thức với cuộc sống, Nhà xuất bản Giáo dục Việt Nam)",
    "options": [
      "tạp chí  “Tao Đàn” – “Vang bóng một thời”.",
      "tập truyện ngắn “Tao Đàn” – “Vang bóng một thời”.",
      "tiểu thuyết “Tao Đàn”  – “Sông Đà”.",
      "tùy bút “Tao Đàn” – “Sông Đà”."
    ],
    "correctIndex": 0,
    "explanation": "Tác phẩm xuất hiện trên tạp chí Tao Đàn rồi được in lại trong Vang bóng một thời.",
    "hint": "Phân biệt nơi công bố đầu tiên và tập truyện."
  },
  {
    "id": "q089",
    "topicId": "chuyen-de-4",
    "question": "Văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung) được trích từ bài kí đề danh tiến sĩ khoa Nhâm Tuất được tổ chức vào năm nào?",
    "options": [
      "Năm 1484.",
      "Năm 1442.",
      "Năm 1469.",
      "Năm 1479."
    ],
    "correctIndex": 1,
    "explanation": "Khoa Nhâm Tuất niên hiệu Đại Bảo thứ ba diễn ra năm 1442.",
    "hint": "Không nhầm với năm 1484 dựng bia."
  },
  {
    "id": "q090",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), cảnh Huấn Cao cho chữ viên quản ngục diễn ra trong buồng giam tối tăm, bẩn thỉu có ý nghĩa gì?",
    "options": [
      "Làm nổi bật sức mạnh của cái đẹp khi ánh sáng nghệ thuật và thiên lương vượt lên trên bóng tối của hoàn cảnh.",
      "Làm cho cảnh cho chữ trở nên gần gũi với một sinh hoạt đời thường trong nhà tù.",
      "Nhấn mạnh rằng nghệ thuật chỉ có giá trị khi được tạo ra trong hoàn cảnh khắc nghiệt.",
      "Cho thấy Huấn Cao không thể thoát khỏi sự chi phối của môi trường nhà tù."
    ],
    "correctIndex": 0,
    "explanation": "Không gian bẩn tối đối lập với hoạt động sáng tạo và ánh sáng thiên lương, làm nổi bật sức mạnh cái đẹp.",
    "hint": "Phân tích tương phản trong cảnh cho chữ."
  },
  {
    "id": "q091",
    "topicId": "chuyen-de-4",
    "question": "Biện pháp tu từ nào được thể hiện rõ qua việc lặp lại mô hình cú pháp trong hai vế sau của văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung)? / “nguyên khí thịnh thì thế nước mạnh, rồi lên cao, nguyên khí suy thì thế nước yếu, rồi xuống thấp.”",
    "options": [
      "Câu hỏi tu từ.",
      "Ẩn dụ.",
      "Nhân hóa.",
      "Điệp cấu trúc."
    ],
    "correctIndex": 3,
    "explanation": "Hai vế lặp mô hình nguyên khí… thì thế nước…, rồi…, tạo phép điệp cấu trúc.",
    "hint": "Quan sát sự song hành về cú pháp."
  },
  {
    "id": "q092",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\", hình ảnh con đò và tiếng gọi đò trong câu: “Tôi kêu đò, đò nọ không thưa/Tôi càng chờ càng đợi, càng trưa chuyến đò” thể hiện điều gì?",
    "options": [
      "Sự chờ đợi vô vọng và tình cảnh lỡ làng của Xúy Vân.",
      "Niềm vui khi được đoàn tụ với người thân.",
      "Mong muốn đi xa để khám phá cuộc sống.",
      "Khát vọng có cuộc sống giàu sang."
    ],
    "correctIndex": 0,
    "explanation": "Tiếng gọi đò không được đáp và chuyến đò muộn gợi sự chờ đợi vô vọng, lỡ làng.",
    "hint": "Giải nghĩa hình ảnh đò theo văn cảnh."
  },
  {
    "id": "q093",
    "topicId": "chuyen-de-2",
    "question": "Đâu là đáp án đúng về thiên nhiên và con người trong khổ thơ dưới đây của bài thơ “Mùa xuân chín”  (Hàn Mặc Tử)? / “Sóng cỏ xanh tươi gợn tới trời. / / Bao cô thôn nữ hát trên đồi / / - Ngày mai trong đám xuân xanh ấy,/ / Có kẻ theo chồng bỏ cuộc chơi.”",
    "options": [
      "Thiên nhiên và con người mang vẻ đẹp của độ xuân thì rạo rực, căng tràn sức sống.",
      "Thiên nhiên và con người mang vẻ u uất, trầm buồn trước sự giao mùa.",
      "Thiên nhiên và con người mang vẻ man mác, bâng khuâng trước thời khắc mùa tàn.",
      "Thiên nhiên và con người mang vẻ bẽn lẽn, thẹn thùng trước sự chảy trôi của thời gian."
    ],
    "correctIndex": 0,
    "explanation": "Sóng cỏ xanh và tiếng hát thôn nữ làm nổi bật thiên nhiên, con người ở độ xuân thì đầy sức sống.",
    "hint": "Kết hợp hình ảnh cảnh và người."
  },
  {
    "id": "q094",
    "topicId": "chuyen-de-3",
    "question": "Đáp án nào KHÔNG đúng khi lí giải bi kịch của Xúy Vân trong \"Xúy Vân giả dại\" trích \"chèo Kim Nham\"",
    "options": [
      "Xúy Vân có cuộc sống hôn nhân viên mãn nhưng vẫn chủ động từ bỏ để chạy theo danh vọng.",
      "Cuộc hôn nhân không có tình yêu khiến Xúy Vân rơi vào trạng thái cô đơn, bế tắc.",
      "Sự khác biệt trong mong muốn và lựa chọn cuộc sống giữa Xúy Vân và Kim Nham góp phần dẫn đến bi kịch.",
      "Trần Phương phụ bạc khiến hi vọng tìm kiếm hạnh phúc của Xúy Vân tan vỡ."
    ],
    "correctIndex": 0,
    "explanation": "Xúy Vân không có hôn nhân viên mãn và không giả dại vì danh vọng.",
    "hint": "Chú ý yêu cầu chọn nhận định không đúng."
  },
  {
    "id": "q095",
    "topicId": "chuyen-de-3",
    "question": "Điền từ vào chỗ trống theo đúng thứ tự sắp xếp trong đoạn văn nghị luận sau: “Xúy Vân đáng trách bởi thay vì đối diện với sai lầm, nàng lại chọn cách trốn tránh bằng việc …. Nhưng, nàng cũng thật đáng thương bởi trong xã hội xưa, người phụ nữ không thể tự nói lên khát vọng … của bản thân” (Kế hoạch bài dạy Ngữ văn 10, Bộ Kết nối tri thức với cuộc sống, tập 1, Nhà xuất bản Đại học Quốc Gia Hà Nội).",
    "options": [
      "khóc lóc – sum họp.",
      "giả dại – hạnh phúc cá nhân.",
      "khóc lóc – lí tưởng.",
      "hóa điên – sống tận hiến."
    ],
    "correctIndex": 1,
    "explanation": "Hai chỗ trống lần lượt nói về cách trốn tránh sai lầm và khát vọng không thể tự bày tỏ.",
    "hint": "Phân biệt hành động và mong muốn của nhân vật."
  },
  {
    "id": "q096",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích “Xúy Vân giả dại” trích “chèo Kim Nham”, câu hát nào thể hiện thân phận bị rẻ rúng của nhân vật Xúy Vân?",
    "options": [
      "“Con cá rô nằm vũng chân trâu – Để cho năm bảy cần câu châu vào!”.",
      "“Ở trong đình có cái khua, cái nhôi – Ở trong cái nón có cái kèo, cái cột”.",
      "“Con vâm kia ấp trứng ba ba – Cưỡi con gà mà đi đánh giặc!”.",
      "“Chờ cho bông lúa chín vàng – Để anh đi gặt, để nàng mang cơm”."
    ],
    "correctIndex": 0,
    "explanation": "Hình ảnh cá rô trong vũng chân trâu bị nhiều cần câu châu vào gợi thân phận bị rẻ rúng, vây bủa.",
    "hint": "Xem hình ảnh mang ý nghĩa tượng trưng."
  },
  {
    "id": "q097",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), hình ảnh “bức lụa trắng trẻo với những nét chữ vuông vắn tươi tắn” gợi ra điều gì?",
    "options": [
      "Một vẻ đẹp thanh cao, sáng trong và có sức sống, đối lập với không gian tối tăm của nhà ngục.",
      "Một vật quý có giá trị chủ yếu về vật chất mà viên quản ngục muốn sở hữu.",
      "Một vật dụng bình thường được sử dụng để trang trí cho căn phòng giam.",
      "Một biểu tượng của quyền lực hành chính mà viên quản ngục muốn khẳng định."
    ],
    "correctIndex": 0,
    "explanation": "Sắc trắng và nét chữ tươi tắn đối lập với sự tối tăm, nhơ bẩn của nhà ngục.",
    "hint": "Chú ý tương phản giữa vật sáng và hoàn cảnh."
  },
  {
    "id": "q098",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia”, Thân Nhân Trung đã thể hiện ít nhất hai tư cách nào?",
    "options": [
      "Người đứng đầu triều đình và người đại diện cho nhân dân.",
      "Người đứng đầu triều đình và người truyền đạt “thánh ý”.",
      "Người truyền đạt “thánh ý” và kẻ sĩ được trọng dụng, thường suy nghĩ về việc báo đáp.",
      "Kẻ sĩ được trọng dụng và người đại diện cho nhân dân."
    ],
    "correctIndex": 2,
    "explanation": "Tác giả vừa truyền đạt thánh ý, vừa tự đặt mình trong tư cách kẻ sĩ được trọng dụng.",
    "hint": "Phân biệt vai trò người viết với người đứng đầu triều đình."
  },
  {
    "id": "q099",
    "topicId": "chuyen-de-4",
    "question": "Vận dụng tư tưởng của Thân Nhân Trung trong văn bản “Hiền tài là nguyên khí của quốc gia”, cách làm nào sau đây của một nhà trường phù hợp nhất với mục đích phát hiện và bồi dưỡng hiền tài?",
    "options": [
      "Chỉ tuyên dương những học sinh đạt thành tích học tập cao mà không xem xét quá trình rèn luyện.",
      "Chỉ chú trọng rèn luyện đạo đức mà không tạo điều kiện phát triển năng lực của học sinh.",
      "Tập trung trao phần thưởng vật chất mà không quan tâm đến trách nhiệm của người được tuyên dương.",
      "Tôn vinh những học sinh có năng lực, phẩm chất tốt, đồng thời tạo điều kiện để các em tiếp tục phát triển và đóng góp cho cộng đồng."
    ],
    "correctIndex": 3,
    "explanation": "Tôn vinh cả năng lực, phẩm chất và tạo điều kiện cống hiến phù hợp tư tưởng bồi dưỡng hiền tài.",
    "hint": "Vận dụng quan niệm tài và đức vào nhà trường."
  },
  {
    "id": "q100",
    "topicId": "chuyen-de-4",
    "question": "Xác định nội dung của đoạn văn sau trích trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung)? / “Ôi kẻ sĩ chốn trường ốc lều tranh, phận thật nhỏ mọn mà được triều đình đề cao rất mực như thế, thì họ phải làm thế nào để tự trọng tấm thân mà ra sức báo đáp?”",
    "options": [
      "Khuyến khích những kẻ sĩ phải có trách nhiệm ra sức báo đáp, gắng sức giúp vua, giúp nước xứng đáng với sự tôn vinh, trọng đãi của nhà vua.",
      "Một câu hỏi của tác giả nhưng chưa có câu trả lời và mong độc giả đưa ra câu trả lời cho thuyết phục và hợp lí.",
      "Làm nổi bật hoàn cảnh của những kẻ sĩ đều là những người có hoàn cảnh nghèo khó, thiếu thốn.",
      "Tất cả các đáp án đều sai."
    ],
    "correctIndex": 0,
    "explanation": "Câu hỏi nhắc kẻ sĩ phải tự trọng và ra sức báo đáp sự trọng đãi của triều đình.",
    "hint": "Xác định đối tượng và trách nhiệm được nhắc tới."
  },
  {
    "id": "q101",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), cặp hình ảnh “kẻ ác” và “người thiện” đặt cạnh nhau tạo nên kiểu quan hệ nghĩa nào?",
    "options": [
      "Đối lập về phẩm chất đạo đức.",
      "Đồng nghĩa về phẩm chất đạo đức.",
      "Quan hệ chỉ hai tên gọi của một người.",
      "Quan hệ liệt kê hai chức quan."
    ],
    "correctIndex": 0,
    "explanation": "Kẻ ác và người thiện là hai đối tượng đối lập về phẩm chất đạo đức.",
    "hint": "Tìm quan hệ nghĩa của hai cụm từ."
  },
  {
    "id": "q102",
    "topicId": "chuyen-de-2",
    "question": "Trong khổ thơ thứ hai của bài thơ “Mùa xuân chín” (Hàn Mặc Tử), con người xuất hiện qua hình ảnh và hoạt động nào? / “Sóng cỏ xanh tươi gợn tới trời. / Bao cô thôn nữ hát trên đồi / - Ngày mai trong đám xuân xanh ấy, / Có kẻ theo chồng, bỏ cuộc chơi.”",
    "options": [
      "Bao cô thôn nữ hát trên đồi.",
      "Các cô thôn nữ đang gánh thóc bên sông.",
      "Người khách xa đang ngắm cảnh xuân.",
      "Cụ già đang ngồi thầm thì dưới gốc trúc."
    ],
    "correctIndex": 0,
    "explanation": "Khổ hai đưa con người vào cảnh xuân qua các cô thôn nữ đang hát trên đồi.",
    "hint": "Xác định chủ thể và hoạt động trong câu thơ."
  },
  {
    "id": "q103",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), hình ảnh “đám xuân xanh” trong câu thơ: “Ngày mai trong đám xuân xanh ấy” thể hiện cho điều gì?",
    "options": [
      "Mùa xuân tươi đẹp của đất nước.",
      "Những thế hệ măng non của đất nước.",
      "Những cô thôn nữ đang ở tuổi đôi mươi.",
      "Môi trường xanh sạch đẹp."
    ],
    "correctIndex": 2,
    "explanation": "Đám xuân xanh gợi tuổi xuân của các cô gái, không chỉ cảnh thiên nhiên.",
    "hint": "Liên hệ câu thơ có kẻ theo chồng."
  },
  {
    "id": "q104",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), tác giả dùng hình ảnh nào để miêu tả về nhân vật viên quản ngục?",
    "options": [
      "“một người thầy thơ lại gầy gò”.",
      "“tính cách dịu dàng và lòng biết giá người, biết trọng người ngay… là một thanh âm trong trẻo chen vào giữa một bản đàn mà nhạc luật đều hỗn loạn xô bồ”.",
      "“lạnh lùng, chúc mũi gông nặng, khom mình thúc mạnh đầu thang gông xuống thềm đá tảng đánh thuỳnh một cái”.",
      "“thế ra y văn võ đều có tài cả”."
    ],
    "correctIndex": 1,
    "explanation": "Hình ảnh thanh âm trong trẻo giữa bản đàn hỗn loạn khắc họa phẩm chất tốt đẹp của quản ngục trong môi trường xấu.",
    "hint": "Tìm hình ảnh mang tính so sánh, biểu tượng."
  },
  {
    "id": "q105",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), hai câu “Khách xa, gặp lúc mùa xuân chín / Lòng trí bâng khuâng sực nhớ làng” cho thấy nỗi nhớ xuất hiện trong hoàn cảnh nào?",
    "options": [
      "Khi người khách xa gặp cảnh mùa xuân chín.",
      "Khi người khách xa dự một lễ đăng quang.",
      "Khi người khách xa nghe tin chiến trận.",
      "Khi người khách xa chuẩn bị lên thuyền ra khơi."
    ],
    "correctIndex": 0,
    "explanation": "Cảnh mùa xuân chín đánh thức nỗi nhớ làng của người khách xa.",
    "hint": "Xác định hoàn cảnh khơi gợi hồi tưởng."
  },
  {
    "id": "q106",
    "topicId": "chuyen-de-4",
    "question": "Quan hệ giữa triều đình và hiền tài được thể hiện trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung) là gì?",
    "options": [
      "Triều đình trọng đãi hiền tài, hiền tài có trách nhiệm ra sức báo đáp",
      "Hiền tài hoàn toàn phụ thuộc vào triều đình.",
      "Triều đình e ngại hiền tài.",
      "Triều đình và hiền tài đối lập nhau."
    ],
    "correctIndex": 0,
    "explanation": "Triều đình trọng đãi người tài, đồng thời người tài có trách nhiệm báo đáp.",
    "hint": "Xem quan hệ hai chiều trong lập luận."
  },
  {
    "id": "q107",
    "topicId": "chuyen-de-3",
    "question": "Câu hát “Tôi không trăng gió lại gặp người gió trăng” trong đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\" cho thấy điều gì?",
    "options": [
      "Xúy Vân rơi vào cay đắng khi nhận ra người mình tin tưởng lại phụ bạc mình.",
      "Xúy Vân đã có được tình yêu như mong muốn.",
      "Xúy Vân không còn quan tâm đến chuyện tình cảm",
      "Trần Phương đã thực hiện lời hứa với Xúy Vân."
    ],
    "correctIndex": 0,
    "explanation": "Lời hát bộc lộ sự cay đắng khi nhận ra người mình tin tưởng lại phụ bạc.",
    "hint": "Chú ý cách đảo trật tự trăng gió và gió trăng."
  },
  {
    "id": "q108",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), người được nhắc đến trong câu thơ “Thầm thĩ với ai ngồi dưới trúc” ngồi dưới loại cây nào?",
    "options": [
      "Cây trúc.",
      "Rặng liễu.",
      "Cành hoa đào.",
      "Dãy núi cao."
    ],
    "correctIndex": 0,
    "explanation": "Câu thơ nêu trực tiếp hình ảnh người ngồi dưới trúc.",
    "hint": "Đọc cụm từ chỉ vị trí của người."
  },
  {
    "id": "q109",
    "topicId": "chuyen-de-2",
    "question": "Sự vật nào dưới đây KHÔNG xuất hiện trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử)?",
    "options": [
      "“Làn nắng ửng”.",
      "“Khói mơ tan”.",
      "“Đám mây hồng”.",
      "“Tà áo biếc”."
    ],
    "correctIndex": 2,
    "explanation": "Đám mây hồng không thuộc hệ thống hình ảnh của bài thơ; ba hình ảnh còn lại xuất hiện ở khổ đầu.",
    "hint": "Đọc lại khổ thơ mở đầu."
  },
  {
    "id": "q110",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), câu văn: “Một người tù cổ đeo gông, chân vướng xiềng, đang dậm tô nét chữ trên tấm lụa trắng tinh căng phẳng trên mảnh ván.” sử dụng biện pháp nghệ thuật gì?",
    "options": [
      "Nhân hoá.",
      "So sánh.",
      "Câu hỏi tu từ.",
      "Liệt kê."
    ],
    "correctIndex": 3,
    "explanation": "Các chi tiết cổ đeo gông, chân vướng xiềng, dậm tô nét chữ được kể nối tiếp nhau.",
    "hint": "Xem cách sắp xếp các hành động, trạng thái."
  },
  {
    "id": "q111",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích “Xúy Vân giả dại” trích “chèo Kim Nham”, câu hát nào thể hiện tâm trạng nhân vật Xúy Vân tự ý thức tình duyên của mình lỡ làng, dở dang?",
    "options": [
      "“Chuột đậu cành rào, muỗi ấp cánh dơi”.",
      "“Cái trứng gà mà tha con quạ lên ngồi trên cây”.",
      "“Tôi càng chờ càng đợi, càng trưa chuyến đò”.",
      "“Đêm năm canh tôi thức cả vừa năm”."
    ],
    "correctIndex": 2,
    "explanation": "Càng chờ càng đợi mà càng trưa chuyến đò gợi sự lỡ làng, chờ đợi vô vọng.",
    "hint": "Liên hệ hình ảnh chuyến đò với tình duyên."
  },
  {
    "id": "q112",
    "topicId": "chuyen-de-2",
    "question": "Trong hai câu thơ “- Ngày mai trong đám xuân xanh ấy, / Có kẻ theo chồng, bỏ cuộc chơi.” (“Mùa xuân chín” – Hàn Mặc Tử), từ “xuân xanh” được dùng theo biện pháp tu từ nào và mang ý nghĩa gì?",
    "options": [
      "Ẩn dụ - chỉ tuổi trẻ, độ tuổi thanh xuân rạo rực của các cô thôn nữ.",
      "So sánh - chỉ màu sắc của cây cỏ, hoa lá trên đồi.",
      "Hoán dụ - chỉ trang phục màu xanh của các cô gái.",
      "Nói quá - chỉ sức sống vô tận của vũ trụ."
    ],
    "correctIndex": 0,
    "explanation": "Xuân xanh được dùng theo nghĩa ẩn dụ chỉ tuổi trẻ của các cô thôn nữ.",
    "hint": "Liên hệ tuổi xuân và hình ảnh theo chồng."
  },
  {
    "id": "q113",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), hình ảnh “làn nắng ửng” trong câu thơ: “Trong làn nắng ửng khói mơ tan” được hiểu là gì?",
    "options": [
      "Ánh nắng nhẹ, tươi tắn của mùa xuân.",
      "Ánh nắng rực rỡ, chói chang của mùa hè.",
      "Ánh nắng vàng tinh khôi của sớm mùa thu.",
      "Ánh nắng nhẹ, ấm áp của mùa đông."
    ],
    "correctIndex": 0,
    "explanation": "Nắng ửng gợi thứ ánh sáng nhẹ, mới lên và tươi tắn của ngày xuân.",
    "hint": "Chú ý sắc thái của từ ửng."
  },
  {
    "id": "q114",
    "topicId": "chuyen-de-3",
    "question": "Xác định tên gọi của điệu hát chèo “thường được dùng khi diễn tả tâm trạng điên loạn của nhân vật, lời hát được khai thác từ loại ca dao nói ngược” (trích “Xúy Vân giả dại” – “chèo Kim Nham”)?",
    "options": [
      "Hát ngược",
      "Hát sắp",
      "Điệu sa lệch",
      "Điệu sử rầu"
    ],
    "correctIndex": 0,
    "explanation": "Hát ngược sử dụng lời ca đảo lộn quy luật thông thường để diễn tả trạng thái điên dại.",
    "hint": "Nhớ đặc trưng lời hát nói ngược."
  },
  {
    "id": "q115",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), cụm từ “cửa Hiền Quan” chỉ địa điểm nào?",
    "options": [
      "Nhà Thái học của trường Quốc Tử Giám.",
      "Cửa Đại Việt.",
      "Cửa ải Chi Lăng.",
      "Cửa biển Thuận An."
    ],
    "correctIndex": 0,
    "explanation": "Theo chú thích được dùng trong ngân hàng, cửa Hiền Quan gắn với Nhà Thái học của trường Quốc Tử Giám.",
    "hint": "Xem chú thích địa danh trong bài học."
  },
  {
    "id": "q116",
    "topicId": "chuyen-de-2",
    "question": "Nhận định nào sau đây thể hiện đúng sự vận động của mạch cảm xúc từ những khổ thơ đầu đến khổ thơ cuối trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử)?",
    "options": [
      "Từ nỗi nhớ quê hương đến niềm vui trước sự đổi thay của cuộc sống.",
      "Từ sự cô đơn, tuyệt vọng đến niềm hạnh phúc khi được trở về quê hương.",
      "Từ sự say mê trước vẻ đẹp của cảnh xuân, tình xuân đến nỗi bâng khuâng, nhớ thương quê hương và con người.",
      "Từ sự tiếc nuối trước mùa xuân đã qua đến niềm tin vào một mùa xuân mới."
    ],
    "correctIndex": 2,
    "explanation": "Mạch cảm xúc chuyển từ cảnh xuân đầy sức sống sang nỗi nhớ làng và người xưa.",
    "hint": "So sánh khổ đầu và khổ cuối."
  },
  {
    "id": "q117",
    "topicId": "chuyen-de-4",
    "question": "“Thế nước” trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung) chỉ điều gì?",
    "options": [
      "Vị thế, sức mạnh, vận mệnh của quốc gia.",
      "Địa hình đất nước.",
      "Lãnh thổ quốc gia.",
      "Nguồn nước của đất nước."
    ],
    "correctIndex": 0,
    "explanation": "Thế nước là sức mạnh, vị thế và vận mệnh quốc gia trong lập luận thịnh suy.",
    "hint": "Hiểu từ theo văn cảnh."
  },
  {
    "id": "q118",
    "topicId": "chuyen-de-2",
    "question": "Đâu là một trong những bút danh của nhà thơ Hàn Mặc Tử?",
    "options": [
      "Lệ Thanh.",
      "Tế Hanh.",
      "Thiên Hư.",
      "Thế Lữ."
    ],
    "correctIndex": 0,
    "explanation": "Lệ Thanh là một bút danh của Hàn Mặc Tử.",
    "hint": "Phân biệt bút danh với tên các nhà thơ khác."
  },
  {
    "id": "q119",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), lời khuyên của Huấn Cao: “Ta khuyên thầy Quản nên thay chốn ở đi.” cho thấy Huấn Cao mong muốn điều gì ở viên quản ngục?",
    "options": [
      "Ông mong viên quản ngục rời khỏi môi trường xấu để bảo vệ thiên lương và giữ gìn sở nguyện cao quý.",
      "Ông mong viên quản ngục tìm cách giúp mình thoát khỏi bản án tử hình.",
      "Ông mong viên quản ngục tiếp tục giữ chức vụ để có điều kiện bảo vệ người tài.",
      "Ông mong viên quản ngục từ bỏ thú chơi chữ vì đó là một sở thích không cần thiết."
    ],
    "correctIndex": 0,
    "explanation": "Huấn Cao muốn quản ngục tránh môi trường dễ làm mất thiên lương để giữ sở nguyện thanh cao.",
    "hint": "Nhớ lời khuyên ở cuối truyện."
  },
  {
    "id": "q120",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), bài kí làm cơ sở cho đoạn trích ban đầu được viết bằng loại chữ nào?",
    "options": [
      "Chữ Hán.",
      "Chữ Quốc ngữ.",
      "Chữ Pháp.",
      "Chữ Nga."
    ],
    "correctIndex": 0,
    "explanation": "Bài kí gốc được viết bằng chữ Hán.",
    "hint": "Phân biệt chữ viết nguyên bản với bản dịch."
  },
  {
    "id": "q121",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), từ “danh tiết” trong lời khuyên kẻ sĩ “rèn luyện danh tiết” nói tới điều gì?",
    "options": [
      "Danh dự và phẩm hạnh của kẻ sĩ.",
      "Số lượng bổng lộc nhận được.",
      "Thứ bậc của các khoa thi hằng năm.",
      "Tên gọi của một loại bia đá."
    ],
    "correctIndex": 0,
    "explanation": "Danh tiết bao hàm danh dự và phẩm hạnh mà người có học cần rèn luyện.",
    "hint": "Tách nghĩa danh và tiết."
  },
  {
    "id": "q122",
    "topicId": "chuyen-de-3",
    "question": "Điền từ thích hợp vào chỗ trống: “Tích trò của chèo dân gian (tích chèo) thường được xây dựng dựa vào ... hay ..., thể hiện các đề tài sinh hoạt, ... gần gũi với khán giả ...” (SGK Ngữ Văn 10, tập 1, Bộ Giáo dục và Đào tạo, tr.126)",
    "options": [
      "Truyện cổ tích - truyện thơ Nôm - đạo đức - bình dân.",
      "Truyện cổ tích - truyện thơ Nôm - lịch sử - bác học.",
      "Truyền thuyết - thần thoại - đạo đức - bình dân.",
      "Truyện thơ Nôm - truyền thuyết - phong tục - phong kiến."
    ],
    "correctIndex": 0,
    "explanation": "Tích chèo thường dựa vào truyện cổ tích, truyện thơ Nôm, gắn đề tài sinh hoạt, đạo đức với khán giả bình dân.",
    "hint": "Đọc lại tri thức về tích trò."
  },
  {
    "id": "q123",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), thiên nhiên trong bức tranh mùa xuân được thể hiện như thế nào?",
    "options": [
      "Rực rỡ, tràn đầy sức sống.",
      "Ảm đạm, đượm buồn.",
      "Hiu quạnh, lạnh lẽo.",
      "Hùng vĩ, dữ dội."
    ],
    "correctIndex": 0,
    "explanation": "Ánh sáng, sắc xanh và sự chuyển động của cảnh vật cho thấy thiên nhiên tràn đầy sức sống.",
    "hint": "Quan sát hệ thống màu sắc và hình ảnh."
  },
  {
    "id": "q124",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), khi nguyên khí suy thì thế nước như thế nào?",
    "options": [
      "Yếu đi, càng xuống thấp.",
      "Không bị ảnh hưởng gì.",
      "Vẫn giữ được sức mạnh.",
      "Mạnh lên nhưng chậm."
    ],
    "correctIndex": 0,
    "explanation": "Văn bản nêu nguyên khí suy thì thế nước yếu, rồi xuống thấp.",
    "hint": "Đối chiếu vế thứ hai của câu luận đề."
  },
  {
    "id": "q125",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), câu thơ: “Hổn hển như lời của nước mây,” sử dụng biện pháp tu từ nào?",
    "options": [
      "Liệt kê.",
      "So sánh.",
      "Nói quá.",
      "Điệp từ."
    ],
    "correctIndex": 1,
    "explanation": "Từ như biểu thị sự so sánh tiếng ca với lời của nước mây.",
    "hint": "Tìm dấu hiệu so sánh trực tiếp."
  },
  {
    "id": "q126",
    "topicId": "chuyen-de-4",
    "question": "Đáp án nào KHÔNG ĐÚNG về nét đặc sắc nghệ thuật của văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung)?",
    "options": [
      "Kết cấu chặt chẽ, mạch lạc.",
      "Giọng điệu vừa trang trọng, vừa thiết tha.",
      "Nhiều dẫn chứng thực tế góp phần làm nên sức thuyết phục cho người đọc.",
      "Sử dụng ngôn ngữ mộc mạc, mang âm hưởng văn hóa dân gian."
    ],
    "correctIndex": 3,
    "explanation": "Văn bản nghị luận có kết cấu chặt chẽ, giọng trang trọng và dẫn chứng; âm hưởng dân gian không phải nét nổi bật.",
    "hint": "Chú ý yêu cầu tìm nhận định không đúng."
  },
  {
    "id": "q127",
    "topicId": "chuyen-de-1",
    "question": "Nếu lược bỏ chi tiết Huấn Cao khuyên viên quản ngục thay đổi chốn ở sau khi cho chữ, phương diện tư tưởng nào của truyện ngắn “Chữ người tử tù” (Nguyễn Tuân) sẽ bị giảm sức biểu đạt rõ nhất?",
    "options": [
      "Sự ngưỡng mộ của viên quản ngục đối với tài viết chữ của Huấn Cao.",
      "Mối quan hệ giữa việc trân trọng cái đẹp và giữ gìn thiên lương của con người.",
      "Sự khác biệt về địa vị xã hội giữa Huấn Cao và viên quản ngục.",
      "Tài năng thư pháp nổi tiếng của Huấn Cao."
    ],
    "correctIndex": 1,
    "explanation": "Lời khuyên về chốn ở làm rõ cái đẹp không tách rời việc giữ gìn thiên lương.",
    "hint": "Xem ý nghĩa tư tưởng của lời khuyên."
  },
  {
    "id": "q128",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), thái độ của viên quản ngục đối với Huấn Cao khác với cách đối xử thông thường của một người cai quản tù nhân ở điểm nào?",
    "options": [
      "Ông âm thầm dành cho Huấn Cao sự biệt đãi vì kính trọng tài năng và nhân cách của ông.",
      "Ông công khai trao cho Huấn Cao quyền tự do đi lại trong nhà lao.",
      "Ông tìm cách giúp Huấn Cao trốn khỏi nhà lao trước ngày thi hành án.",
      "Ông luôn đối xử với Huấn Cao như một người có địa vị cao hơn mình về mặt hành chính."
    ],
    "correctIndex": 0,
    "explanation": "Quản ngục âm thầm biệt đãi Huấn Cao vì ngưỡng mộ tài năng và nhân cách của người tử tù.",
    "hint": "Nhớ thái độ và động cơ của quản ngục."
  },
  {
    "id": "q129",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích \"Xúy Vân giả dại\" (chèo Kim Nham), sự đối lập giữa ước mơ gia đình bình dị và thực tế cuộc sống hôn nhân của Xúy Vân có ý nghĩa gì?",
    "options": [
      "Làm nổi bật khoảng cách giữa khát vọng hạnh phúc chính đáng và hiện thực cô đơn, bế tắc, qua đó góp phần lí giải bi kịch của Xúy Vân.",
      "Cho thấy cuộc sống hôn nhân của Xúy Vân không ảnh hưởng đến tâm trạng của nàng.",
      "Khẳng định mọi bi kịch của Xúy Vân đều xuất phát từ việc nàng không thích lao động.",
      "Chứng minh Xúy Vân không thực sự mong muốn có gia đình."
    ],
    "correctIndex": 0,
    "explanation": "Ước mơ bình dị tương phản với thực tế cô đơn, qua đó lí giải bi kịch của Xúy Vân.",
    "hint": "So sánh khát vọng và hiện thực."
  },
  {
    "id": "q130",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), chi tiết nào trực tiếp cho thấy Huấn Cao vẫn bị trói buộc về thể xác ngay trong lúc sáng tạo nghệ thuật?",
    "options": [
      "Huấn Cao cổ đeo gông, chân vướng xiềng khi viết chữ.",
      "Huấn Cao thản nhiên nhận rượu thịt của viên quản ngục.",
      "Huấn Cao khuyên viên quản ngục thay đổi chốn ở.",
      "Huấn Cao cảm động trước tấm lòng của viên quản ngục."
    ],
    "correctIndex": 0,
    "explanation": "Gông và xiềng trực tiếp thể hiện tình trạng bị giam cầm về thể xác ngay trong cảnh viết chữ.",
    "hint": "Tìm chi tiết vật chất biểu thị sự trói buộc."
  },
  {
    "id": "q131",
    "topicId": "chuyen-de-3",
    "question": "Đoạn trích “Xúy Vân giả dại” được trích trong tác phẩm nào?",
    "options": [
      "Kim Nham.",
      "Quan Âm Thị Kính.",
      "Huyện đường.",
      "Phạm Công – Cúc Hoa."
    ],
    "correctIndex": 0,
    "explanation": "Xúy Vân giả dại là đoạn trích của vở chèo Kim Nham.",
    "hint": "Phân biệt tên đoạn trích và tên vở chèo."
  },
  {
    "id": "q132",
    "topicId": "chuyen-de-1",
    "question": "Những nhân vật chính trong tập truyện ngắn “Vang bóng một thời” (Nguyễn Tuân) là những người như thế nào?",
    "options": [
      "Hầu hết nhân vật chính trong tập truyện ngắn “Vang bóng một thời” (Nguyễn Tuân) là những người nông dân hiền lành, lương thiện.",
      "Hầu hết nhân vật chính trong tập truyện ngắn “Vang bóng một thời” (Nguyễn Tuân) là những con người tài hoa mà lỡ thời, bất mãn, bế tắc trước thực trạng xã hội đương thời.",
      "Hầu hết nhân vật chính trong tập truyện ngắn “Vang bóng một thời” (Nguyễn Tuân) là những người nông dân hiền lành, lương thiện bị rơi vào cảnh bần cùng hóa, bị tha hóa cả về nhân hình và nhân phẩm.",
      "Hầu hết nhân vật chính trong tập truyện ngắn “Vang bóng một thời” (Nguyễn Tuân) là những người phụ nữ có chồng đi chinh chiến ở nơi xa."
    ],
    "correctIndex": 1,
    "explanation": "Nhân vật trong tập truyện thường lưu giữ vẻ đẹp tài hoa của một thời đã qua nhưng không hòa hợp với thực tại.",
    "hint": "Chú ý đặc điểm con người tài hoa lỡ thời."
  },
  {
    "id": "q133",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), từ “sực” trong cụm “sực nhớ làng” cho biết nỗi nhớ xuất hiện như thế nào?",
    "options": [
      "Bất chợt, đột nhiên.",
      "Theo lịch hẹn định sẵn.",
      "Sau một lời nhắc trực tiếp.",
      "Do một mệnh lệnh bắt buộc."
    ],
    "correctIndex": 0,
    "explanation": "Sực cho thấy nỗi nhớ bất ngờ xuất hiện khi gặp cảnh xuân.",
    "hint": "Chú ý từ đứng ngay trước nhớ."
  },
  {
    "id": "q134",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích “Xúy Vân giả dại” trích “chèo Kim Nham”, qua hành động giả dại của Xúy Vân, em cảm nhận điều gì về nhân vật?",
    "options": [
      "Xúy Vân là người không cam chịu sống mãi cuộc đời cô đơn, bất hạnh.",
      "Xúy Vân đang tìm cách tự giải phóng bản thân mình để tìm đến niềm hạnh phúc lứa đôi đích thực.",
      "Hành động giả dại cũng cho thấy sự phản kháng của Xúy Vân đối với cuộc hôn nhân sắp đặt, không có tình yêu trong xã hội xưa.",
      "Tất cả đáp án đều đúng."
    ],
    "correctIndex": 3,
    "explanation": "Hành động giả dại thể hiện sự không cam chịu, mong tự giải phóng và phản kháng hôn nhân sắp đặt.",
    "hint": "Đọc đủ các phương diện của hành động."
  },
  {
    "id": "q135",
    "topicId": "chuyen-de-3",
    "question": "Trong hai câu hát sau của đoạn trích “Xúy Vân giả dại” (trích chèo Kim Nham), biện pháp tu từ nào được thể hiện trực tiếp qua việc lặp lại từ “đò” ở hai vế của câu hát đầu? / “Tôi kêu đò, đò nọ không thưa, / Tôi càng chờ càng đợi, càng trưa chuyến đò.”",
    "options": [
      "Điệp từ.",
      "So sánh.",
      "Nói quá.",
      "Đảo ngữ."
    ],
    "correctIndex": 0,
    "explanation": "Từ đò xuất hiện liên tiếp ở hai vế đầu, trực tiếp thể hiện phép điệp từ.",
    "hint": "Tìm từ được lặp nguyên dạng."
  },
  {
    "id": "q136",
    "topicId": "chuyen-de-2",
    "question": "Phong trào Thơ mới chịu ảnh hưởng của thơ ca nước nào?",
    "options": [
      "Pháp.",
      "Mỹ.",
      "Nga.",
      "Trung Quốc."
    ],
    "correctIndex": 0,
    "explanation": "Thơ mới chịu ảnh hưởng quan trọng của thơ ca Pháp trong quá trình hiện đại hóa.",
    "hint": "Liên hệ bối cảnh giao lưu văn học."
  },
  {
    "id": "q137",
    "topicId": "chuyen-de-4",
    "question": "Từ văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), anh/chị rút ra được bài học gì về vai trò của thế hệ trẻ đối với sự phát triển của đất nước?",
    "options": [
      "Thế hệ trẻ nên biết cách tận hưởng những niềm vui của tuổi trẻ vì thời gian một đi sẽ không trở lại, chúng ta sẽ hối tiếc vì không biết tận hưởng.",
      "Thế hệ trẻ nên dành toàn bộ thời gian cho việc rèn luyện thể lực vì có sức khỏe là có tất cả.",
      "Thế hệ trẻ cần rèn luyện và tu dưỡng cả về đạo đức lẫn học tập, trau dồi những kĩ năng cần thiết và không bao giờ bỏ cuộc trước khó khăn, thử thách hay thất bại.",
      "Thế hệ trẻ nên tích cực tham gia các câu lạc bộ văn học để rèn luyện khả năng viết lách thật tốt, từ đó mới có thể sáng tác ra nhiều tác phẩm văn học hay."
    ],
    "correctIndex": 2,
    "explanation": "Tư tưởng coi trọng hiền tài đặt ra yêu cầu rèn luyện cả đạo đức, tri thức và năng lực cho thế hệ trẻ.",
    "hint": "Liên hệ hai phương diện tài và đức."
  },
  {
    "id": "q138",
    "topicId": "chuyen-de-2",
    "question": "Nhịp thơ và cách ngắt câu đặc biệt trong câu thơ: “Trên giàn thiên lí. Bóng xuân sang.” (“Mùa xuân chín” – Hàn Mặc Tử) mang lại hiệu quả biểu đạt nào?",
    "options": [
      "Bộc lộ sự ngỡ ngàng, ngạc nhiên thú vị khi bước chân mùa xuân nhẹ nhàng chạm đến không gian.",
      "Diễn tả sự bế tắc, ngưng trệ của thời gian mùa xuân.",
      "Thể hiện nỗi buồn ủ rũ trước sự trôi qua nhanh chóng của mùa xuân.",
      "Tạo cảm giác nặng nề, u uất cho bức tranh làng quê."
    ],
    "correctIndex": 0,
    "explanation": "Dấu chấm giữa dòng thơ làm nhịp thơ ngắt bất ngờ, nhấn mạnh khoảnh khắc nhận ra xuân sang.",
    "hint": "Quan sát dấu câu đặc biệt."
  },
  {
    "id": "q139",
    "topicId": "chuyen-de-3",
    "question": "Đáp án nào KHÔNG đúng khi nhận xét về giá trị nội dung và nghệ thuật của đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\"?",
    "options": [
      "Đoạn trích chủ yếu ca ngợi cuộc sống hôn nhân hạnh phúc của Xúy Vân và Kim Nham, đồng thời khẳng định nàng đã tìm được tình yêu trọn vẹn bên Trần Phương.",
      "Đoạn trích thể hiện bi kịch của người phụ nữ có khát vọng hạnh phúc chính đáng nhưng không thể tự quyết định cuộc đời mình trong xã hội phong kiến.",
      "Đoạn trích bộc lộ niềm cảm thương đối với số phận bất hạnh của Xúy Vân.",
      "Nghệ thuật khắc họa tâm lí nhân vật được thể hiện qua sự đan xen giữa lời tỉnh và lời dại, kết hợp với các điệu hát và động tác múa đặc trưng của chèo."
    ],
    "correctIndex": 0,
    "explanation": "Đoạn trích thể hiện bi kịch hôn nhân và tình yêu chứ không ca ngợi hạnh phúc trọn vẹn của nhân vật.",
    "hint": "Đối chiếu nhận định với diễn biến tích chèo."
  },
  {
    "id": "q140",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), câu thơ: “Sột soạt gió trêu tà áo biếc” có sử dụng những biện pháp tu từ nào?",
    "options": [
      "Nhân hóa, đảo ngữ.",
      "So sánh, điệp ngữ.",
      "Ẩn dụ, nói giảm nói tránh.",
      "Điệp ngữ, hoán dụ."
    ],
    "correctIndex": 0,
    "explanation": "Gió được gán hành động trêu của con người; từ sột soạt được đưa lên đầu câu, phù hợp cách xác định của ngân hàng.",
    "hint": "Xét hành động của gió và trật tự từ."
  },
  {
    "id": "q141",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\", nguyên nhân nào khiến Xúy Vân rơi vào bi kịch hôn nhân?",
    "options": [
      "Cuộc hôn nhân không có tình yêu, trong khi nàng khao khát hạnh phúc riêng.",
      "Nàng không muốn xây dựng gia đình.",
      "Nàng không muốn làm công việc gia đình.",
      "Nàng mong muốn có địa vị cao hơn chồng."
    ],
    "correctIndex": 0,
    "explanation": "Cuộc hôn nhân không có tình yêu mâu thuẫn với khát vọng hạnh phúc riêng của Xúy Vân.",
    "hint": "Liên hệ hoàn cảnh và khát vọng nhân vật."
  },
  {
    "id": "q142",
    "topicId": "chuyen-de-4",
    "question": "Đáp án nào KHÔNG ĐÚNG về ý nghĩa của việc khắc bia tiến sĩ được đề cập đến trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung)?",
    "options": [
      "Ngăn ngừa điều xấu, ý xấu bị ngăn chặn, kẻ ác lấy đó làm răn, người thiện theo đó mà cố gắng.",
      "Khiến cho kẻ sĩ trông vào mà phấn chấn, hâm mộ, rèn luyện danh tiết, gắng sức giúp vua.",
      "Dẫn việc dĩ vãng, chỉ lối tương lai, vừa để rèn giũa danh tiếng cho sĩ phu, vừa để củng cố mệnh mạch cho nhà nước.",
      "Thể hiện với bạn bè quốc tế về số lượng tiến sĩ ở Việt Nam rất đông."
    ],
    "correctIndex": 3,
    "explanation": "Văn bản nêu mục đích khuyến thiện, răn ác và củng cố vận nước, không nhằm khoe số lượng tiến sĩ với quốc tế.",
    "hint": "Chú ý mục đích giáo dục và chính trị."
  },
  {
    "id": "q143",
    "topicId": "chuyen-de-2",
    "question": "Điền từ còn thiếu vào chỗ trống theo đúng thứ tự sắp xếp trong câu: “Thơ Hàn Mặc Tử bộc lộ một thế giới … mãnh liệt với những cung bậc cảm xúc được đẩy đến tột cùng. … thơ của ông giàu cảm giác mạnh với nhiều hình ảnh độc đáo, thể hiện trí tưởng tượng phóng khoáng, thậm chí …”. (Sách giáo khoa Ngữ văn 10, Kết nối tri thức với cuộc sống, tập 1, Nhà xuất bản Giáo dục Việt Nam).",
    "options": [
      "nội tâm – ngôn ngữ – kì dị.",
      "nhân vật – hình ảnh – vui vẻ.",
      "hình ảnh – chữ viết – thú vị.",
      "thơ mộng – nhân vật – tinh tế."
    ],
    "correctIndex": 0,
    "explanation": "Nhận định nhấn mạnh thế giới nội tâm, ngôn ngữ thơ và trí tưởng tượng kì dị của Hàn Mặc Tử.",
    "hint": "Đọc lại phần giới thiệu phong cách tác giả."
  },
  {
    "id": "q144",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), từ “bâng khuâng” trong câu “Lòng trí bâng khuâng sực nhớ làng” thể hiện trạng thái nào?",
    "options": [
      "Xao xuyến, có điều vương vấn trong lòng.",
      "Giận dữ, muốn trách phạt người khác.",
      "Hoảng sợ trước nguy hiểm cận kề.",
      "Hân hoan vì vừa giành chiến thắng."
    ],
    "correctIndex": 0,
    "explanation": "Bâng khuâng diễn tả trạng thái xao xuyến, vương vấn khó gọi thành tên.",
    "hint": "Phân biệt các sắc thái cảm xúc."
  },
  {
    "id": "q145",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), những người đỗ đạt được tác giả biểu dương vì đã đóng góp cho đất nước ở những lĩnh vực nào?",
    "options": [
      "Văn học và công việc chính sự.",
      "Buôn bán và vận chuyển hàng hóa.",
      "Chế tạo binh khí và luyện võ.",
      "Đánh cá và xây dựng đê biển."
    ],
    "correctIndex": 0,
    "explanation": "Những người đỗ đạt được biểu dương vì có đóng góp về văn học và chính sự.",
    "hint": "Tìm hai lĩnh vực được nhắc trong dẫn chứng."
  },
  {
    "id": "q146",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\", câu hát: \"Con gà rừng ăn lẫn với công/Đắng cay chẳng có chịu được, ức!\" góp phần thể hiện điều gì?",
    "options": [
      "Sự lạc lõng, đắng cay và cảm giác không hòa hợp của Xúy Vân trong cuộc sống gia đình.",
      "Niềm vui của Xúy Vân khi được sống trong gia đình hạnh phúc.",
      "Sự tự hào của Xúy Vân về thành công của chồng.",
      "Mong muốn của Xúy Vân được sống cuộc đời giàu sang."
    ],
    "correctIndex": 0,
    "explanation": "Hình ảnh gà rừng ăn lẫn với công biểu đạt sự không hòa hợp, đắng cay và lạc lõng.",
    "hint": "Liên hệ nghĩa biểu tượng của hình ảnh."
  },
  {
    "id": "q147",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), việc khắc tên người đỗ tiến sĩ lên bia đá trực tiếp nhằm mục đích gì?",
    "options": [
      "Ghi danh và tôn vinh những người đỗ tiến sĩ.",
      "Ca tụng sự bao dung của các vị vua.",
      "Vinh danh cha mẹ của bậc hiền tài.",
      "Tố cáo tội ác của giặc xâm lăng."
    ],
    "correctIndex": 0,
    "explanation": "Khắc tên lên bia đá trực tiếp lưu danh và tôn vinh người đỗ tiến sĩ.",
    "hint": "Phân biệt tác dụng trực tiếp và ý nghĩa lâu dài."
  },
  {
    "id": "q148",
    "topicId": "chuyen-de-1",
    "question": "Đáp án nào sắp xếp đúng trình tự các sự việc liên quan đến Huấn Cao và viên quản ngục trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân)?",
    "options": [
      "Huấn Cao cho chữ – Huấn Cao khước từ viên quản ngục – Huấn Cao hiểu được tấm lòng của viên quản ngục.",
      "Huấn Cao hiểu được tấm lòng của viên quản ngục – Huấn Cao cho chữ – Huấn Cao khước từ viên quản ngục.",
      "Huấn Cao khước từ viên quản ngục – Huấn Cao hiểu được tấm lòng của viên quản ngục – Huấn Cao cho chữ.",
      "Huấn Cao cho chữ – Huấn Cao hiểu được tấm lòng của viên quản ngục – Huấn Cao khước từ viên quản ngục."
    ],
    "correctIndex": 2,
    "explanation": "Huấn Cao ban đầu cự tuyệt, sau hiểu tấm lòng quản ngục rồi mới cho chữ.",
    "hint": "Sắp xếp sự thay đổi thái độ theo thời gian."
  },
  {
    "id": "q149",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích “Xúy Vân giả dại” (trích chèo Kim Nham), câu hát nào sau đây thể hiện rõ đặc điểm của lối nói ngược?",
    "options": [
      "“Chờ cho bông lúa chín vàng”.",
      "“Tôi chắp tay lạy bạn đừng cười”.",
      "“Cái trứng gà mà tha con quạ lên ngồi trên cây”.",
      "“Chả nên gia thất thì về”."
    ],
    "correctIndex": 2,
    "explanation": "Trứng gà tha con quạ là hình ảnh đảo lộn quy luật tự nhiên, tiêu biểu cho nói ngược.",
    "hint": "Tìm hình ảnh trái với thực tế thông thường."
  },
  {
    "id": "q150",
    "topicId": "chuyen-de-1",
    "question": "Đáp án nào không đúng về giá trị nghệ thuật của truyện ngắn “Chữ người tử tù” (Nguyễn Tuân)?",
    "options": [
      "Nghệ thuật tạo tình huống truyện độc đáo, đặc sắc (cuộc gặp gỡ và mối quan hệ éo le, trớ trêu của Huấn Cao và viên quản ngục).",
      "Thủ pháp tương phản, đối lập.",
      "Ngôn ngữ góc cạnh, giàu hình ảnh, có tính tạo hình.",
      "Sử dụng sáng tạo chất liệu văn học dân gian."
    ],
    "correctIndex": 3,
    "explanation": "Tình huống truyện, tương phản và ngôn ngữ tạo hình là những nét nổi bật; chất liệu dân gian không phải đặc sắc chính được nêu.",
    "hint": "Chú ý yêu cầu chọn nhận định không đúng."
  },
  {
    "id": "q151",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), từ “thầm thĩ” trong hai câu thơ sau gợi tả đặc điểm nào của âm thanh? / “Thầm thĩ với ai ngồi dưới trúc, / Nghe ra ý vị và thơ ngây.”",
    "options": [
      "Nhỏ nhẹ, như lời trò chuyện kín đáo.",
      "Ồn ào, như tiếng hò hét.",
      "Chát chúa, như tiếng kim loại va nhau.",
      "Dồn dập, như tiếng trống trận."
    ],
    "correctIndex": 0,
    "explanation": "Thầm thĩ gợi âm thanh nhỏ nhẹ, thân mật như lời trò chuyện kín đáo.",
    "hint": "Chú ý sắc thái âm thanh của từ láy."
  },
  {
    "id": "q152",
    "topicId": "chuyen-de-1",
    "question": "Tác phẩm nào sau đây KHÔNG phải sáng tác của Nguyễn Tuân?",
    "options": [
      "Chí Phèo",
      "Vang bóng một thời",
      "Thiếu quê hương",
      "Chùa Đàn"
    ],
    "correctIndex": 0,
    "explanation": "Chí Phèo là tác phẩm của Nam Cao, không thuộc sáng tác Nguyễn Tuân.",
    "hint": "Phân biệt tác giả của các truyện ngắn hiện đại."
  },
  {
    "id": "q153",
    "topicId": "chuyen-de-1",
    "question": "Nhân vật nào không xuất hiện trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân)?",
    "options": [
      "Huấn Cao.",
      "Viên quản ngục.",
      "Ngô Tử Văn.",
      "Thầy thơ lại."
    ],
    "correctIndex": 2,
    "explanation": "Ngô Tử Văn thuộc Tản Viên từ Phán sự lục; ba nhân vật còn lại xuất hiện trong truyện.",
    "hint": "Đối chiếu hệ thống nhân vật hai tác phẩm."
  },
  {
    "id": "q154",
    "topicId": "chuyen-de-3",
    "question": "Chỉ ra nét đặc sắc nghệ thuật trong đoạn trích “Xúy Vân giả dại” trích chèo Kim Nham?",
    "options": [
      "Ngôn ngữ được thể hiện đa dạng theo nhiều cách.",
      "Thể hiện được những đặc trưng của thể loại chèo.",
      "Sự kết hợp của thành ngữ, tục ngữ, ca dao,… trong lời thoại mang đậm chất dân gian.",
      "Tất cả đáp án đều đúng."
    ],
    "correctIndex": 3,
    "explanation": "Cả ngôn ngữ đa dạng, đặc trưng chèo và chất liệu dân gian đều góp phần làm nên nghệ thuật đoạn trích.",
    "hint": "Đối chiếu cả ba nhận định."
  },
  {
    "id": "q155",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), việc nêu tên ở tháp Nhạn, ban danh hiệu Long hổ, bày tiệc Văn hỉ có điểm chung gì?",
    "options": [
      "Đều là hình thức vinh danh, chúc mừng người đỗ đạt.",
      "Đều là hình thức trừng phạt người thi hỏng.",
      "Đều là việc tuyển chọn quan lại.",
      "Đều là nghi lễ cầu mùa."
    ],
    "correctIndex": 0,
    "explanation": "Tháp Nhạn, danh hiệu Long hổ và tiệc Văn hỉ đều là cách tôn vinh kẻ sĩ đỗ đạt.",
    "hint": "Tìm chức năng chung của ba hình thức."
  },
  {
    "id": "q156",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), trong câu “Chữ ông Huấn Cao đẹp lắm, vuông lắm” có tác dụng như thế nào trong việc khắc họa nhân vật Huấn Cao?",
    "options": [
      "Làm nổi bật vẻ đẹp rắn rỏi, mạnh mẽ, cân đối và tài hoa trong nét chữ của Huấn Cao, qua đó góp phần khắc họa vẻ đẹp tài hoa của nhân vật.",
      "Khắc họa sự mềm mại, uyển chuyển và nhẹ nhàng trong nét chữ của Huấn Cao.",
      "Nhấn mạnh số lượng và sự đa dạng của những con chữ mà Huấn Cao đã viết.",
      "Cho thấy Huấn Cao thường xuyên sử dụng những kiểu chữ khác nhau khi viết."
    ],
    "correctIndex": 0,
    "explanation": "Nét chữ đẹp, vuông gợi sự rắn rỏi, cân đối và tài hoa của Huấn Cao.",
    "hint": "Liên hệ nét chữ với phẩm chất nhân vật."
  },
  {
    "id": "q157",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), Huấn Cao được giới thiệu là người như thế nào trước khi bị đưa vào nhà lao?",
    "options": [
      "Người cầm đầu cuộc khởi nghĩa chống lại triều đình.",
      "Một viên quan nổi tiếng chuyên cai quản nhà tù.",
      "Một nghệ sĩ chuyên sống bằng nghề viết chữ thuê.",
      "Một thương nhân giàu có thường đi buôn bán xa."
    ],
    "correctIndex": 0,
    "explanation": "Huấn Cao là người đứng đầu cuộc nổi dậy chống triều đình nên bị bắt và kết án.",
    "hint": "Nhớ thân phận nhân vật trước khi vào ngục."
  },
  {
    "id": "q158",
    "topicId": "chuyen-de-2",
    "question": "“Trong làn nắng ửng khói mơ tan / Đôi mái nhà tranh lấm tấm vàng / Sột soạt gió trêu tà áo biếc / Trên giàn thiên lí. Bóng xuân sang.” / (Hàn Mặc Tử, “Mùa xuân chín”) / Âm thanh nào được miêu tả trong khổ thơ trên?",
    "options": [
      "Tiếng “sột soạt” của tiếng gió trêu tà áo biếc.",
      "Tiếng hót ríu rít của chim sẻ trên giàn thiên lí.",
      "Tiếng trò chuyện rôm rả của các cô thôn nữ.",
      "Tiếng sóng biển vỗ rì rào ngoài khơi xa."
    ],
    "correctIndex": 0,
    "explanation": "Sột soạt là âm thanh được gợi trực tiếp trong câu thơ về gió và tà áo biếc.",
    "hint": "Tìm từ tượng thanh ở khổ đầu."
  },
  {
    "id": "q159",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), đoạn “Ví thử hồi đó được mắt thấy thì lòng thiện tràn đầy, ý xấu bị ngăn chặn, đâu còn dám nảy sinh như vậy được? Thế thì việc dựng tấm bia đá này ích lợi rất nhiều...” triển khai lí lẽ theo trình tự nào?",
    "options": [
      "Nêu giả thiết về tác động của việc tận mắt chứng kiến bia đá khơi dậy điều thiện, ngăn ý xấu, rồi rút ra kết luận về ích lợi của việc dựng bia.",
      "Nêu luận điểm, rồi liệt kê các dẫn chứng lịch sử.",
      "So sánh hai triều đại, rồi rút ra bài học cho người đời sau.",
      "Nêu thực trạng bỏ sót nhân tài, rồi đề xuất giải pháp tuyển chọn."
    ],
    "correctIndex": 0,
    "explanation": "Tác giả giả định tác động giáo dục của bia đá rồi rút ra kết luận về ích lợi của việc dựng bia.",
    "hint": "Chú ý từ ví thử và thế thì."
  },
  {
    "id": "q160",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích “Xúy Vân giả dại” trích “chèo Kim Nham”, nguyên nhân sâu xa dẫn đến bi kịch cuộc đời của Xúy Vân là do đâu?",
    "options": [
      "Cha mẹ ép duyên.",
      "Kim Nham không yêu thương nàng.",
      "Chế độ phong kiến kìm hãm tình cảm, khát vọng của con người.",
      "Do Xúy Vân sống trong cảnh mồ côi, nghèo khổ."
    ],
    "correctIndex": 2,
    "explanation": "Những ràng buộc phong kiến kìm hãm quyền lựa chọn tình yêu và hạnh phúc của người phụ nữ.",
    "hint": "Phân biệt nguyên nhân sâu xa và trực tiếp."
  },
  {
    "id": "q161",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), kết cấu “vừa để rèn giũa danh tiếng cho sĩ phu, vừa để củng cố mệnh mạch cho nhà nước” trong câu bàn về lợi ích của bia đá thể hiện quan hệ nào giữa hai mục đích được nêu?",
    "options": [
      "Hai mục đích cùng được coi trọng và bổ sung cho nhau.",
      "Mục đích sau phủ định hoàn toàn mục đích trước.",
      "Chỉ có mục đích thứ nhất được chấp nhận.",
      "Hai mục đích loại trừ nhau, không thể cùng tồn tại."
    ],
    "correctIndex": 0,
    "explanation": "Cặp vừa để… vừa để… cho thấy hai lợi ích song hành, bổ sung lẫn nhau.",
    "hint": "Quan sát cặp từ nối giữa các vế."
  },
  {
    "id": "q162",
    "topicId": "chuyen-de-4",
    "question": "Để làm rõ vai trò quan trọng của hiền tài trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), tác giả dựa vào căn cứ nào?",
    "options": [
      "Quy luật thịnh – suy của nguyên khí và việc làm của các đế vương xưa.",
      "Số liệu về dân số.",
      "Lời kể của dân chúng.",
      "Kinh nghiệm của các nước láng giềng."
    ],
    "correctIndex": 0,
    "explanation": "Tác giả kết hợp quy luật thịnh suy của nguyên khí với việc trọng dụng người tài của các đế vương.",
    "hint": "Phân biệt lí lẽ và dẫn chứng lịch sử."
  },
  {
    "id": "q163",
    "topicId": "chuyen-de-2",
    "question": "Trong khổ thơ sau, sắc vàng của ánh nắng xuân được miêu tả đọng lại trên hình ảnh nào? / “Trong làn nắng ửng khói mơ tan / Đôi mái nhà tranh lấm tấm vàng / Sột soạt gió trêu tà áo biếc / Trên giàn thiên lí. Bóng xuân sang.” / (Hàn Mặc Tử, “Mùa xuân chín”)",
    "options": [
      "Đôi mái nhà tranh.",
      "Giàn thiên lí.",
      "Tà áo biếc.",
      "Đỉnh đồi xa."
    ],
    "correctIndex": 0,
    "explanation": "Câu thứ hai đặt sắc vàng trên đôi mái nhà tranh.",
    "hint": "Đọc hình ảnh đi cùng cụm lấm tấm vàng."
  },
  {
    "id": "q164",
    "topicId": "chuyen-de-3",
    "question": "Câu hát “Tôi càng chờ càng đợi, càng trưa chuyến đò” (đoạn trích “Xúy Vân giả dại”, trích chèo Kim Nham), từ ngữ nào được lặp lại, tạo sắc thái tăng tiến?",
    "options": [
      "“Càng… càng… càng…”.",
      "“Tôi… đò…”.",
      "“Chờ đợi… chuyến đò”",
      "“Trưa… đò…”"
    ],
    "correctIndex": 0,
    "explanation": "Càng được lặp lại ba lần, tạo sắc thái tăng tiến của sự chờ đợi.",
    "hint": "Quan sát từ đứng đầu các cụm nối tiếp."
  },
  {
    "id": "q165",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), câu “một cảnh tượng xưa nay chưa từng có” có thể được hiểu sâu sắc nhất như thế nào?",
    "options": [
      "Đó là sự thăng hoa của cái đẹp và thiên lương trong nơi vốn thuộc về bóng tối, đồng thời làm đảo chiều quan hệ quyền lực tinh thần giữa các nhân vật.",
      "Đó là một cảnh sinh hoạt hiếm gặp trong nhà lao vì có người được phép viết chữ.",
      "Đó là cảnh Huấn Cao lần đầu được nhận sự biệt đãi từ một viên quản ngục.",
      "Đó là cảnh viên quản ngục được tận mắt chứng kiến một tài năng nghệ thuật nổi tiếng."
    ],
    "correctIndex": 0,
    "explanation": "Sự kiện khác thường khẳng định cái đẹp và thiên lương chiến thắng bóng tối, đảo chiều quyền uy tinh thần.",
    "hint": "Vượt khỏi cách hiểu chỉ là một cảnh hiếm gặp."
  },
  {
    "id": "q166",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), câu thơ “Nghe ra ý vị và thơ ngây” cho thấy tiếng ca được cảm nhận ở phương diện nào?",
    "options": [
      "Không chỉ qua âm thanh mà còn qua nét duyên và sự hồn nhiên.",
      "Chỉ qua độ cao của ngọn núi.",
      "Chỉ qua màu sắc của dòng sông.",
      "Chỉ qua sự thay đổi thời tiết."
    ],
    "correctIndex": 0,
    "explanation": "Ý vị và thơ ngây thể hiện cảm nhận về nét duyên, sự hồn nhiên bên cạnh âm thanh.",
    "hint": "Đọc hai từ chỉ sắc thái cảm nhận."
  },
  {
    "id": "q167",
    "topicId": "chuyen-de-1",
    "question": "Thông điệp mà tác giả Nguyễn Tuân muốn gửi tới người đọc qua tác phẩm “Chữ người tử tù” là gì?",
    "options": [
      "Hãy biết thấu hiểu cho số phận bất hạnh của những người tử tù.",
      "Hãy biết trân trọng những con người có tài đánh cờ, viết thơ.",
      "Hãy biết trân trọng những con người có thiên lương trong sáng, không bị biến đổi bản chất thiện lương dù ở trong hoàn cảnh nào, cần biết đấu tranh với nghịch cảnh, vươn tới giá trị tốt đẹp và hoàn thiện nhân cách.",
      "Hãy học cách viết chữ đẹp để thể hiện mình là người có hoài bão."
    ],
    "correctIndex": 2,
    "explanation": "Thông điệp hướng đến trân trọng thiên lương, vượt nghịch cảnh và hoàn thiện nhân cách.",
    "hint": "Chọn ý bao quát giá trị tư tưởng của truyện."
  },
  {
    "id": "q168",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\", Trần Phương đã gây ra điều gì trong cuộc đời Xúy Vân?",
    "options": [
      "Khiến nàng thất vọng vì bị phụ tình.",
      "Giúp nàng và Kim Nham hiểu nhau hơn.",
      "Giúp nàng thoát khỏi mọi đau khổ.",
      "Giúp nàng có một cuộc sống gia đình bình yên."
    ],
    "correctIndex": 0,
    "explanation": "Trần Phương phụ bạc khiến Xúy Vân thất vọng, bi kịch càng sâu sắc.",
    "hint": "Nhớ kết cục mối quan hệ với Trần Phương."
  },
  {
    "id": "q169",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), chi tiết nào thể hiện rõ nhất quan niệm của Huấn Cao rằng nghệ thuật phải gắn với nhân cách?",
    "options": [
      "Huấn Cao chỉ cho chữ khi nhận ra viên quản ngục là người có tấm lòng trong sáng và biết trọng người tài.",
      "Huấn Cao nhận rượu thịt một cách ung dung trong những ngày bị giam cầm.",
      "Huấn Cao thản nhiên trước tiếng gông bị dội lên nền đá của nhà lao.",
      "Huấn Cao không quan tâm đến những lời bàn tán của những người xung quanh."
    ],
    "correctIndex": 0,
    "explanation": "Điều kiện để Huấn Cao cho chữ là nhận ra tấm lòng biết trọng người tài, thể hiện sự gắn kết nghệ thuật và nhân cách.",
    "hint": "Phân biệt động cơ tinh thần với sự biệt đãi."
  },
  {
    "id": "q170",
    "topicId": "chuyen-de-2",
    "question": "Ngôn ngữ trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử) có nét gì đặc sắc?",
    "options": [
      "Ngôn ngữ tinh tế, giàu tính liên tưởng.",
      "Ngôn ngữ triết lí, triết luận sâu sắc.",
      "Ngôn ngữ độc thoại, đối thoại đặc sắc.",
      "Ngôn ngữ hóm hỉnh đậm chất lính."
    ],
    "correctIndex": 0,
    "explanation": "Cách phối hợp âm thanh, màu sắc và hình ảnh bất ngờ tạo nên ngôn ngữ tinh tế, giàu liên tưởng.",
    "hint": "Quan sát cách nhà thơ sử dụng hình ảnh."
  },
  {
    "id": "q171",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích “Xúy Vân giả dại” (trích chèo Kim Nham), Xúy Vân tự bộc bạch điều gì trong phần xưng danh?",
    "options": [
      "Nàng xưng đầy đủ tên tuổi, quê quán, gia cảnh và lễ phép chào hỏi mọi người.",
      "Nàng không xưng tên họ mà chỉ cười nói như một kẻ điên dại.",
      "Nàng chỉ xưng tên mà không nhắc đến Kim Nham hay Trần Phương.",
      "Nàng tự xưng tên, tài năng, đồng thời bộc bạch việc phụ Kim Nham, say đắm Trần Phương và tình cảnh giả dại."
    ],
    "correctIndex": 3,
    "explanation": "Xúy Vân tự giới thiệu tên, tài năng và bộc bạch tình cảnh, quan hệ với Kim Nham và Trần Phương.",
    "hint": "Đọc phần xưng danh của nhân vật."
  },
  {
    "id": "q172",
    "topicId": "chuyen-de-2",
    "question": "Ý kiến nào sau đây nhận xét đúng nhất về tâm trạng của nhân vật trữ tình thể hiện qua hai câu thơ: “- Ngày mai trong đám xuân xanh ấy, / Có kẻ theo chồng, bỏ cuộc chơi.” (“Mùa xuân chín” – Hàn Mặc Tử)?",
    "options": [
      "Sự ngậm ngùi, tiếc nuối thoáng qua trước sự trôi chảy của thời gian và sự đổi thay của đời người.",
      "Niềm vui mừng khôn xiết khi thấy các cô thôn nữ tìm được hạnh phúc lứa đôi.",
      "Thái độ trách móc, giận dỗi vì các cô gái đã bỏ rơi cuộc vui chung.",
      "Nỗi tuyệt vọng, u uất tột cùng về số phận bi thương của chính mình."
    ],
    "correctIndex": 0,
    "explanation": "Viễn cảnh có người theo chồng gợi sự ngậm ngùi trước thời gian và sự đổi thay của tuổi trẻ.",
    "hint": "Chú ý đối lập hiện tại và ngày mai."
  },
  {
    "id": "q173",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), câu văn: \" Những đoạn gông đã bóng thì loáng như có người đánh lá chuối khô\" sử dụng biện pháp tu từ nào?",
    "options": [
      "So sánh.",
      "Nhân hóa.",
      "Câu hỏi tu từ.",
      "Điệp từ."
    ],
    "correctIndex": 0,
    "explanation": "Từ như nối trạng thái bóng loáng của gông với hình ảnh được đánh bằng lá chuối khô.",
    "hint": "Chú ý từ nối giữa hai hình ảnh."
  },
  {
    "id": "q174",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), tên tuổi của những người đỗ tiến sĩ được khắc lên chất liệu nào?",
    "options": [
      "Gỗ.",
      "Đồng.",
      "Giấy.",
      "Đá."
    ],
    "correctIndex": 3,
    "explanation": "Tên người đỗ tiến sĩ được khắc trên bia đá để lưu danh.",
    "hint": "Chú ý vật liệu của văn bia."
  },
  {
    "id": "q175",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), trong câu: \"Trong khung cửa sổ có nhiều con song kẻ những nét đen thẳng lên nền trời lốm đốm tinh tú, một ngôi sao Hôm nhấp nháy như muốn trụt xuống phía chân trời không định\" sử dụng biện pháp nghệ thuật gì?",
    "options": [
      "So sánh.",
      "Điệp cấu trúc.",
      "Câu hỏi tu từ.",
      "Điệp từ."
    ],
    "correctIndex": 0,
    "explanation": "Từ như tạo liên hệ so sánh trong cách miêu tả ngôi sao Hôm.",
    "hint": "Tìm dấu hiệu hình thức của phép so sánh."
  },
  {
    "id": "q176",
    "topicId": "chuyen-de-3",
    "question": "Nhận định nào phân tích sâu sắc nhất mâu thuẫn nội tâm của Xúy Vân trong đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\"?",
    "options": [
      "Xúy Vân vừa khao khát tình yêu, hạnh phúc riêng, vừa bị giằng xé bởi những ràng buộc đạo đức, nỗi sợ dư luận và sự day dứt trước lựa chọn của mình.",
      "Xúy Vân hoàn toàn không nhận thức được hành động và hoàn cảnh của mình.",
      "Xúy Vân chỉ lo sợ dư luận nên không thực sự có khát vọng tình yêu.",
      "Xúy Vân chỉ muốn thoát khỏi Kim Nham nên không có bất cứ mâu thuẫn tâm lí nào."
    ],
    "correctIndex": 0,
    "explanation": "Khát vọng hạnh phúc riêng xung đột với đạo đức, dư luận và sự day dứt của nhân vật.",
    "hint": "Nhận diện các yếu tố giằng xé nội tâm."
  },
  {
    "id": "q177",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), việc tác giả nhắc tới những người đỗ đạt nhưng sa ngã cho thấy điều gì về học vấn và đạo đức?",
    "options": [
      "Người có học vấn và đỗ đạt vẫn phải giữ gìn phẩm hạnh, tránh những hành vi bất chính.",
      "Có học vị thì mọi hành vi đều tự động trở nên đúng đắn.",
      "Có học vị thì việc nhận hối lộ được xem là đáng khen.",
      "Người có học vấn thì không cần chịu trách nhiệm về hành vi của mình."
    ],
    "correctIndex": 0,
    "explanation": "Việc đỗ đạt không bảo đảm phẩm hạnh; người có học vẫn phải tránh hành vi bất chính.",
    "hint": "Phân biệt học vấn và đạo đức."
  },
  {
    "id": "q178",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), câu “Há chỉ là chuộng văn suông, ham tiếng hão mà thôi đâu” bác bỏ cách nhìn nào về việc dựng bia tiến sĩ?",
    "options": [
      "Cho rằng dựng bia chỉ để chạy theo hư danh.",
      "Cho rằng bia đá có chức năng ghi tên người đỗ.",
      "Cho rằng kẻ sĩ có thể đọc nội dung trên bia.",
      "Cho rằng các thế hệ sau có thể xem văn bia."
    ],
    "correctIndex": 0,
    "explanation": "Câu hỏi tu từ phủ nhận quan niệm dựng bia chỉ nhằm chuộng văn, ham danh tiếng hão.",
    "hint": "Chú ý sắc thái phủ định của câu hỏi."
  },
  {
    "id": "q179",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\", vì sao Xúy Vân nghe theo lời Trần Phương, giả dại để thoát khỏi Kim Nham?",
    "options": [
      "Vì nàng tin vào lời hứa hẹn của Trần Phương và hi vọng có thể tìm được tình yêu, hạnh phúc riêng.",
      "Vì nàng không còn bất cứ mong muốn nào đối với cuộc sống.",
      "Vì nàng muốn giúp Kim Nham tập trung học hành.",
      "Vì nàng muốn được mọi người chú ý."
    ],
    "correctIndex": 0,
    "explanation": "Xúy Vân tin lời hứa của Trần Phương và mong tìm thấy hạnh phúc riêng.",
    "hint": "Xác định động cơ nghe theo Trần Phương."
  },
  {
    "id": "q180",
    "topicId": "chuyen-de-4",
    "question": "Từ văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), đâu là bài học lịch sử quan trọng nhất mà anh/chị rút ra được?",
    "options": [
      "Hiền tài là người vừa có đức vừa có tài.",
      "Chỉ cần coi trọng giáo dục chữ nghĩa để sản sinh ra thật nhiều hiền tài cho đất nước.",
      "Cần ban thưởng thật nhiều hiện vật cho hiền tài để họ được đủ đầy và có động lực cống hiến nhiều hơn cho đất nước.",
      "Hiền tài có mối quan hệ sống còn đối với sự thịnh – suy của đất nước."
    ],
    "correctIndex": 3,
    "explanation": "Sự thịnh suy của nguyên khí gắn trực tiếp với sự thịnh suy của đất nước, là bài học trung tâm.",
    "hint": "Tìm ý bao quát nhất từ luận đề."
  },
  {
    "id": "q181",
    "topicId": "chuyen-de-1",
    "question": "Trong “Vang bóng một thời” (tập truyện ngắn của Nguyễn Tuân), hầu hết các nhân vật chính là hiện thân cho điều gì?",
    "options": [
      "Họ là hiện thân của những vẻ đẹp còn sót lại từ thời quá khứ: thú chơi tao nhã, nếp sống thanh cao, tinh thần hào hiệp, nghĩa khí...",
      "Họ là hiện thân của cái đẹp chỉ thuộc về giới thượng lưu và những con người tài hoa của một thời đã qua.",
      "Họ là hiện thân của cái xấu, cái ác chỉ tồn tại trong những hoàn cảnh đặc biệt, tách khỏi đời sống hiện tại.",
      "Họ là hiện thân của cái đẹp được tạo nên bởi những cá nhân có tài năng siêu nhiên đặc biệt."
    ],
    "correctIndex": 0,
    "explanation": "Thú chơi tao nhã, nếp sống thanh cao và nghĩa khí là những vẻ đẹp quá khứ được nhân vật lưu giữ.",
    "hint": "Chú ý ý nghĩa nhan đề tập truyện."
  },
  {
    "id": "q182",
    "topicId": "chuyen-de-3",
    "question": "Từ bi kịch của Xúy Vân, nhận định nào khái quát đầy đủ nhất giá trị nội dung và nghệ thuật của đoạn trích \"Xúy Vân giả dại\" trích \"Chèo Kim Nham\"?",
    "options": [
      "Đoạn trích khắc họa tâm trạng phức tạp của Xúy Vân qua sự đan xen lời hát tỉnh và dại, qua đó thể hiện niềm cảm thông với khát vọng hạnh phúc chính đáng nhưng bị bế tắc trong xã hội phong kiến.",
      "Đoạn trích chủ yếu tạo tiếng cười bằng hành động giả dại, không chú trọng đời sống nội tâm nhân vật.",
      "Đoạn trích chỉ lên án sự phụ bạc của Trần Phương, không đề cập đến khát vọng hạnh phúc của Xúy Vân.",
      "Đoạn trích khẳng định rằng chỉ cần theo đuổi tình yêu, con người có thể vượt qua mọi ràng buộc và đạt được hạnh phúc."
    ],
    "correctIndex": 0,
    "explanation": "Lời hát tỉnh và dại khắc họa nội tâm, đồng thời gợi cảm thông với khát vọng bị bế tắc.",
    "hint": "Chọn phương án kết hợp nội dung và nghệ thuật."
  },
  {
    "id": "q183",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), hành vi nào khiến một số người đỗ đạt bị tác giả phê phán?",
    "options": [
      "Nhận hối lộ để rồi hư hỏng.",
      "Dùng văn học để phục vụ đất nước.",
      "Tham gia công việc trị nước.",
      "Được quốc gia tin dùng."
    ],
    "correctIndex": 0,
    "explanation": "Tác giả phê phán việc một số người đỗ đạt nhận hối lộ và sa ngã.",
    "hint": "Tìm dẫn chứng về hành vi đáng răn."
  },
  {
    "id": "q184",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), nhan đề “Chữ người tử tù” có ý nghĩa gì?",
    "options": [
      "Gắn nghệ thuật thư pháp với hình tượng Huấn Cao, qua đó làm nổi bật vẻ đẹp tài hoa và nhân cách của người nghệ sĩ trong hoàn cảnh đặc biệt.",
      "Chỉ nhằm thông báo rằng nhân vật chính đang bị giam và có khả năng viết chữ.",
      "Chủ yếu nhấn mạnh hoàn cảnh pháp lí của Huấn Cao mà không liên quan đến vẻ đẹp con người.",
      "Chủ yếu giới thiệu một thú vui trong nhà tù mà không gắn với tư tưởng của tác phẩm."
    ],
    "correctIndex": 0,
    "explanation": "Nhan đề gắn chữ với người tử tù, qua đó làm nổi bật tài hoa và nhân cách trong hoàn cảnh nghịch lí.",
    "hint": "Phân tích hai thành tố của nhan đề."
  },
  {
    "id": "q185",
    "topicId": "chuyen-de-3",
    "question": "Đặc trưng của nghệ thuật chèo được thể hiện như thế nào qua đoạn trích “Xúy Vân giả dại” trích “chèo Kim Nham”?",
    "options": [
      "Sự kết hợp giữa diễn xuất đầy tính biểu cảm của diễn viên với nói, hát, múa trên nền hòa tấu của nhạc cụ dân tộc.",
      "Xây dựng tâm trạng nhân vật chèo có chiều sâu: tâm trạng đau buồn nhưng điệu hát lại vui rộn rã, lúc đang khóc lại bật lên tiếng cười, đang cười bỗng chìm đắm vào sầu não.",
      "Tích trò là yếu tố đầu tiên, làm điểm tựa cho toàn bộ hoạt động biểu diễn, thể hiện các đề tài sinh hoạt, đạo đức gần gũi với khán giả bình dân.",
      "Tất cả đáp án đều đúng."
    ],
    "correctIndex": 3,
    "explanation": "Diễn xuất, lời hát, múa, nhạc cụ, tích trò và chiều sâu tâm trạng đều là những yếu tố nghệ thuật được nêu.",
    "hint": "Xem đặc trưng sân khấu tổng hợp của chèo."
  },
  {
    "id": "q186",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), hình ảnh “tiếng ca” và “bờ sông trắng nắng chang chang” trong hai câu thơ sau lần lượt gợi cảm nhận trực tiếp bằng những giác quan nào? / “Tiếng ca vắt vẻo lưng chừng núi” / “Dọc bờ sông trắng nắng chang chang?”",
    "options": [
      "Thính giác và thị giác.",
      "Cả hai hình ảnh đều chỉ gợi khứu giác.",
      "Tiếng ca chỉ gợi vị giác, còn bờ sông chỉ gợi xúc giác.",
      "Cả hai hình ảnh đều không gợi cảm nhận giác quan nào."
    ],
    "correctIndex": 0,
    "explanation": "Tiếng ca được nghe bằng thính giác, bờ sông và ánh nắng được nhìn bằng thị giác.",
    "hint": "Phân biệt hình ảnh âm thanh và thị giác."
  },
  {
    "id": "q187",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), từ láy “chang chang” trong câu “Dọc bờ sông trắng nắng chang chang?” gợi đặc điểm nào của ánh nắng?",
    "options": [
      "Gay gắt, chói sáng.",
      "Dịu nhẹ, mờ nhạt.",
      "Lạnh buốt, âm u.",
      "Leo lét, sắp tắt."
    ],
    "correctIndex": 0,
    "explanation": "Chang chang gợi nắng gay gắt, chói sáng trên bờ sông.",
    "hint": "Xét cường độ ánh sáng."
  },
  {
    "id": "q188",
    "topicId": "chuyen-de-1",
    "question": "Điền từ vào chỗ trống trong đoạn văn sau: “Sáng tác của Nguyễn Tuân bộc lộ cái tôi độc đáo, tài hoa, …; tràn đầy niềm say mê …; thể hiện tấm lòng thiết tha gắn bó với cảnh sắc quê hương xứ sở và thái độ nâng niu, trân trọng các giá trị văn hóa của …”. (Sách giáo khoa Ngữ văn 10, tập một, Kết nối tri thức với cuộc sống, Nhà xuất bản Giáo dục Việt Nam)",
    "options": [
      "uyên bác – cái đẹp – dân tộc.",
      "bình dị – nghệ thuật – nhân văn.",
      "uyên bác – cái xấu – thế giới.",
      "uyên thâm – cái đẹp – thời chiến."
    ],
    "correctIndex": 0,
    "explanation": "Ba từ khóa hoàn chỉnh nhận định về cái tôi, niềm say mê và giá trị văn hóa trong sáng tác Nguyễn Tuân.",
    "hint": "Đọc phần giới thiệu phong cách tác giả."
  },
  {
    "id": "q189",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích \"Xúy Vân giả dại\" trích \"chèo Kim Nham\", nhân vật Xúy Vân đang ở trong tình cảnh nào?",
    "options": [
      "Đau khổ, bế tắc trong cuộc sống hôn nhân",
      "Hạnh phúc trong cuộc sống hôn nhân.",
      "Sung túc, đủ đầy về vật chất.",
      "Vui vẻ chờ đợi chồng trở về."
    ],
    "correctIndex": 0,
    "explanation": "Xúy Vân cảm thấy đau khổ, bế tắc trong cuộc hôn nhân không như mong muốn.",
    "hint": "Nhớ cảnh ngộ trước khi giả dại."
  },
  {
    "id": "q190",
    "topicId": "chuyen-de-2",
    "question": "Trong bài thơ “Mùa xuân chín” (Hàn Mặc Tử), các từ “vắt vẻo”, “hổn hển”, “thầm thĩ” có đặc điểm chung nào về cấu tạo từ?",
    "options": [
      "Đều là từ láy.",
      "Đều là từ ghép đẳng lập.",
      "Đều là từ đơn một tiếng.",
      "Đều là từ ghép Hán Việt chính phụ."
    ],
    "correctIndex": 0,
    "explanation": "Vắt vẻo, hổn hển và thầm thĩ đều là từ láy.",
    "hint": "Xem quan hệ âm thanh giữa các tiếng."
  },
  {
    "id": "q191",
    "topicId": "chuyen-de-2",
    "question": "Đâu KHÔNG PHẢI là sáng tác của nhà thơ Hàn Mặc Tử?",
    "options": [
      "“Thơ Hàn Mặc Tử”.",
      "“Chơi giữa mùa trăng”.",
      "“Gái quê”.",
      "“Thuyền và biển”."
    ],
    "correctIndex": 3,
    "explanation": "Thuyền và biển là thơ Xuân Quỳnh, không phải sáng tác Hàn Mặc Tử.",
    "hint": "Chú ý yêu cầu phủ định."
  },
  {
    "id": "q192",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), cặp từ ngữ nào thể hiện trực tiếp sự đối lập về trạng thái của nguyên khí?",
    "options": [
      "Thịnh – suy.",
      "Cao – mạnh.",
      "Yếu – suy.",
      "Danh – tiết."
    ],
    "correctIndex": 0,
    "explanation": "Thịnh và suy trực tiếp diễn tả hai trạng thái đối lập của nguyên khí.",
    "hint": "Tìm hai từ bổ nghĩa cho nguyên khí."
  },
  {
    "id": "q193",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), lời đáp: “Kẻ mê muội này xin bái lĩnh” thể hiện sự chuyển biến nào trong thái độ của viên quản ngục?",
    "options": [
      "Sự kính phục, khiêm nhường và thành tâm tiếp nhận lời khuyên của Huấn Cao.",
      "Sự miễn cưỡng làm theo lời Huấn Cao vì đang ở trong tình thế bất lợi.",
      "Sự phản đối kín đáo trước quan niệm của Huấn Cao về cái đẹp.",
      "Sự vui mừng vì đã hoàn thành nhiệm vụ được giao trong nhà lao."
    ],
    "correctIndex": 0,
    "explanation": "Lời bái lĩnh biểu thị sự khiêm nhường, kính phục và thành tâm tiếp nhận lời khuyên.",
    "hint": "Chú ý sắc thái của từ bái lĩnh."
  },
  {
    "id": "q194",
    "topicId": "chuyen-de-1",
    "question": "Trong truyện ngắn “Chữ người tử tù” (Nguyễn Tuân), thầy thơ lại đã có thái độ như thế nào trước tấm lòng của viên quản ngục dành cho Huấn Cao?",
    "options": [
      "Cảm thông và ủng hộ.",
      "Chê trách và phản đối.",
      "Thờ ơ và lạnh nhạt.",
      "Hoài nghi và tìm cách ngăn cản."
    ],
    "correctIndex": 0,
    "explanation": "Thầy thơ lại thấu hiểu tấm lòng quản ngục và góp phần giúp sở nguyện được thực hiện.",
    "hint": "Nhớ vai trò trung gian của nhân vật."
  },
  {
    "id": "q195",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), việc vua cho khắc bia tiến sĩ đề danh ở cửa Hiền Quan nhằm mục đích gì?",
    "options": [
      "Để phô trương sự giàu có của quốc gia.",
      "Để thể hiện sự bao dung, độ lượng của bậc minh quân.",
      "Để khuyến khích hiền tài rèn luyện danh tiết, gắng sức giúp vua.",
      "Để tri ân cha mẹ của hiền tài."
    ],
    "correctIndex": 2,
    "explanation": "Dựng bia khích lệ kẻ sĩ rèn danh tiết và nỗ lực cống hiến cho đất nước.",
    "hint": "Chú ý mục đích hướng đến người có học."
  },
  {
    "id": "q196",
    "topicId": "chuyen-de-2",
    "question": "Câu thơ “Sóng cỏ xanh tươi gợn tới trời.” trong khổ 2 bài thơ “Mùa xuân chín” (Hàn Mặc Tử) gợi tả bức tranh thiên nhiên như thế nào?",
    "options": [
      "Một không gian bao la, rộng lớn, tràn ngập sắc xanh và dạt dào sức sống.",
      "Bức tranh thiên nhiên âm u, mây đen bao phủ gợn sóng khắp chân trời.",
      "Cảnh đồng cỏ khô héo, xơ xác kéo dài đến tận chân trời.",
      "Bức tranh biển cả cuộn sóng dữ dội trong những ngày đông."
    ],
    "correctIndex": 0,
    "explanation": "Sóng cỏ gợn tới trời mở rộng tầm nhìn, gợi màu xanh và sức sống dạt dào.",
    "hint": "Chú ý chiều rộng và độ cao không gian."
  },
  {
    "id": "q197",
    "topicId": "chuyen-de-1",
    "question": "Nhận định nào sau đây đúng và phù hợp với phong cách nghệ thuật của Nguyễn Tuân?",
    "options": [
      "Sáng tác của Nguyễn Tuân bộc lộ cái tôi độc đáo, tài hoa, uyên bác; tràn đầy niềm say mê cái đẹp, thể hiện tấm lòng thiết tha gắn bó với cảnh sắc quê hương xứ sở và thái độ nâng niu trân trọng các giá trị văn hóa dân tộc.",
      "Lối viết chủ yếu giản dị, tự nhiên, hạn chế sử dụng những hình ảnh giàu sức gợi.",
      "Lối viết thiên về kể chuyện theo trình tự thời gian, ít chú trọng vẻ đẹp ngôn từ.",
      "Lối viết chủ yếu sử dụng ngôn ngữ khẩu ngữ để tái hiện đời sống sinh hoạt bình thường."
    ],
    "correctIndex": 0,
    "explanation": "Cái tôi tài hoa, uyên bác, niềm say mê cái đẹp và tình yêu văn hóa dân tộc tạo nên phong cách Nguyễn Tuân.",
    "hint": "Nhận diện các từ khóa phong cách."
  },
  {
    "id": "q198",
    "topicId": "chuyen-de-3",
    "question": "Trong vở chèo Kim Nham, nhân vật nào là chồng của Xúy Vân trước khi nàng thực hiện việc giả dại?",
    "options": [
      "Kim Nham.",
      "Trần Phương.",
      "Lưu Bình.",
      "Dương Lễ."
    ],
    "correctIndex": 0,
    "explanation": "Kim Nham là chồng Xúy Vân; Trần Phương là người nàng muốn theo.",
    "hint": "Phân biệt quan hệ giữa các nhân vật."
  },
  {
    "id": "q199",
    "topicId": "chuyen-de-4",
    "question": "Trong văn bản “Hiền tài là nguyên khí của quốc gia” (Thân Nhân Trung), việc vừa ban ân huệ vừa dựng bia đề danh cho thấy chính sách nào của triều đình?",
    "options": [
      "Trọng dụng, tôn vinh người tài cả khi đương thời lẫn lâu dài về sau.",
      "Chỉ tập trung phát triển quân sự.",
      "Giảm bớt vai trò của khoa cử.",
      "Hạn chế số người đỗ đạt."
    ],
    "correctIndex": 0,
    "explanation": "Ban ân kết hợp dựng bia cho thấy việc trọng người tài không chỉ nhất thời mà còn hướng đến hậu thế.",
    "hint": "So sánh sự tôn vinh trước mắt và lâu dài."
  },
  {
    "id": "q200",
    "topicId": "chuyen-de-3",
    "question": "Trong đoạn trích “Xúy Vân giả dại” trích “chèo Kim Nham”, hát điệu con gà rừng mang ý nghĩa gì?",
    "options": [
      "Vô nghĩa, Xúy Vân hát để giả điên.",
      "Chỉ là câu đệm thêm cho lời hát có vần, có điệu.",
      "Thể hiện nỗi nhớ người tình của Xúy Vân.",
      "Diễn tả nỗi niềm đắng cay, bực tức của Xúy Vân."
    ],
    "correctIndex": 3,
    "explanation": "Điệu con gà rừng biểu đạt cảm giác lạc lõng, đắng cay và uất ức của Xúy Vân.",
    "hint": "Liên hệ lời hát đắng cay và ức."
  }
];
