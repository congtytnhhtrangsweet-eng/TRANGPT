export type ChuyenDeTaskType = 'mcq' | 'match' | 'fill' | 'decode';

export interface ChuyenDeMcqTask {
  id: string;
  type: 'mcq';
  title: string;
  visualCaption: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface ChuyenDeMatchTask {
  id: string;
  type: 'match';
  title: string;
  visualCaption: string;
  prompt: string;
  pairs: { id: string; left: string; right: string }[];
  explanation: string;
}

export interface ChuyenDeFillTask {
  id: string;
  type: 'fill';
  title: string;
  visualCaption: string;
  promptBefore: string;
  promptAfter: string;
  wordBank: string[];
  correctWord: string;
  explanation: string;
}

export interface ChuyenDeDecodeTask {
  id: string;
  type: 'decode';
  title: string;
  visualCaption: string;
  prompt: string;
  clues: string[];
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export type ChuyenDeTask =
  | ChuyenDeMcqTask
  | ChuyenDeMatchTask
  | ChuyenDeFillTask
  | ChuyenDeDecodeTask;

export interface ChuyenDeStage {
  id: string;
  number: number;
  badgeCode: string;
  title: string;
  subtitle: string;
  accent: 'orange' | 'blue' | 'green';
  evidenceNote: string;
  keyPoints: string[];
  keywords: string[];
  tasks: ChuyenDeTask[];
}

export const CHUYEN_DE_STAGES: ChuyenDeStage[] = [
  {
    id: 'heritage-26',
    number: 26,
    badgeCode: 'HERITAGE 26 EXPLORE',
    title: 'Xưởng sáng tạo di sản',
    subtitle: 'Khai thác giá trị văn hóa',
    accent: 'orange',
    evidenceNote: 'Hoàn thành nhiệm vụ nhận diện và chuyển hóa chất liệu di sản thành sản phẩm sáng tạo.',
    keyPoints: [
      'Di sản văn hóa gồm di sản vật thể (di tích, hiện vật, văn bia) và di sản phi vật thể (chèo cổ, dân ca, nghệ thuật thư pháp).',
      'Khai thác giá trị văn hóa hiệu quả là biết giữ nguyên linh hồn truyền thống nhưng làm mới hình thức thể hiện để gần gũi với thế hệ trẻ.',
      'Sản phẩm từ xưởng sáng tạo di sản phải gắn với bối cảnh lịch sử – thẩm mĩ chân thực của tác phẩm văn học.',
    ],
    keywords: ['Giá trị văn hóa', 'Di sản vật thể & phi vật thể', 'Chuyển hóa sáng tạo', 'Bản sắc dân tộc'],
    tasks: [
      {
        id: 'h26-t1',
        type: 'match',
        title: 'Ghép nối chất liệu di sản – Sản phẩm sáng tạo',
        visualCaption: 'Xưởng sáng tạo di sản · Liên kết chất liệu truyền thống với hình thức hiện đại',
        prompt: 'Hãy ghép mỗi chất liệu di sản văn học (cột trái) với hướng khai thác sáng tạo phù hợp (cột phải):',
        pairs: [
          { id: 'p1', left: 'Cảnh cho chữ trong Chữ người tử tù', right: 'Triển lãm thư pháp ánh sáng & câu chuyện thiên lương' },
          { id: 'p2', left: 'Làn điệu Con gà rừng, Hát quá giang', right: 'Podcast hoặc video trải nghiệm sân khấu Chèo cổ' },
          { id: 'p3', left: 'Văn bia Tiến sĩ Văn Miếu (Thân Nhân Trung)', right: 'Ấn phẩm đồ họa thông tin về truyền thống trọng hiền tài' },
        ],
        explanation: 'Khai thác giá trị văn hóa là đưa tinh hoa di sản vào các định dạng mới mẻ (triển lãm, số hóa, infographic) mà vẫn giữ trọn thông điệp gốc.',
      },
      {
        id: 'h26-t2',
        type: 'fill',
        title: 'Điền khuyết nguyên tắc khai thác di sản',
        visualCaption: 'Công thức cốt lõi tại Xưởng sáng tạo di sản (Chặng 26)',
        promptBefore: 'Khi khai thác di sản vào sản phẩm mới, người sáng tạo cần bảo tồn ',
        promptAfter: ' của văn hóa truyền thống trước khi đổi mới hình thức thể hiện.',
        wordBank: ['giá trị cốt lõi', 'xu hướng ngẫu nhiên', 'lợi nhuận ngắn hạn', 'hình thức sao chép'],
        correctWord: 'giá trị cốt lõi',
        explanation: 'Bảo tồn giá trị cốt lõi (nhân văn, thẩm mĩ, lịch sử) là nền tảng để sáng tạo không làm biến dạng di sản.',
      },
      {
        id: 'h26-t3',
        type: 'mcq',
        title: 'Thử thách nhận diện sản phẩm di sản',
        visualCaption: 'Tình huống thực tế · Lựa chọn ý tưởng đúng định hướng Chặng 26',
        question: 'Đâu là phương án thể hiện đúng tinh thần "Khai thác giá trị văn hóa" trong Xưởng sáng tạo di sản?',
        options: [
          'Thiết kế bộ thẻ minh họa kèm giải thích điển tích trong thơ Hàn Mặc Tử và văn xuôi Nguyễn Tuân',
          'Thay đổi hoàn toàn nội dung tác phẩm cổ để tạo kịch tính giải trí đơn thuần',
          'Sao chép nguyên văn bài viết trên mạng mà không cần tìm hiểu nguồn gốc',
          'Chỉ dùng hình ảnh minh họa hiện đại không liên quan đến bối cảnh di sản',
        ],
        correctIndex: 0,
        explanation: 'Thiết kế bộ thẻ minh họa kèm chú giải điển tích giúp lan tỏa tri thức văn hóa chuẩn xác và hấp dẫn.',
      },
    ],
  },
  {
    id: 'heritage-27',
    number: 27,
    badgeCode: 'HERITAGE 27 EXPLORE',
    title: 'Ngọn lửa tri thức',
    subtitle: 'Sáng tạo có trách nhiệm',
    accent: 'blue',
    evidenceNote: 'Hoàn thành nhiệm vụ kiểm chứng thông tin, tôn trọng bản quyền và đạo đức sáng tạo.',
    keyPoints: [
      'Sáng tạo có trách nhiệm đòi hỏi kiểm chứng nguồn tư liệu chính xác (tên tác giả, năm sáng tác, trích dẫn nguyên văn).',
      'Luôn ghi rõ nguồn trích dẫn, tôn trọng quyền tác giả và không xuyên tạc giá trị lịch sử – văn hóa.',
      'Lan tỏa tri thức trung thực, tránh giật tít sai sự thật khi truyền thông về di sản văn học.',
    ],
    keywords: ['Trung thực học thuật', 'Bản quyền & Trích nguồn', 'Kiểm chứng tư liệu', 'Trách nhiệm cộng đồng'],
    tasks: [
      {
        id: 'h27-t1',
        type: 'mcq',
        title: 'Kiểm định tính trách nhiệm trong sáng tạo',
        visualCaption: 'Ngọn lửa tri thức · Xử lý tư liệu trước khi công bố sản phẩm',
        question: 'Khi sử dụng lại hình ảnh hoặc trích đoạn tư liệu về Văn Miếu – Quốc Tử Giám vào bài thuyết trình, hành động nào thể hiện "Sáng tạo có trách nhiệm"?',
        options: [
          'Kiểm tra lại niên đại văn bia (1442 / 1484), đối chiếu văn bản chuẩn và ghi rõ nguồn trích dẫn',
          'Tự ý sửa số liệu năm dựng bia cho dễ nhớ hơn',
          'Xóa tên tác giả nguồn ảnh để bài thuyết trình trông gọn hơn',
          'Tổng hợp tin đồn chưa kiểm chứng để thu hút sự chú ý',
        ],
        correctIndex: 0,
        explanation: 'Đối chiếu thông tin chuẩn xác và ghi rõ nguồn trích dẫn là nguyên tắc vàng của sáng tạo có trách nhiệm.',
      },
      {
        id: 'h27-t2',
        type: 'fill',
        title: 'Hoàn thiện cam kết người sáng tạo tri thức',
        visualCaption: 'Chuẩn mực Chặng 27 · Giữ sáng ngọn lửa tri thức',
        promptBefore: 'Mọi sản phẩm số hóa về di sản văn học cần bảo đảm tính chính xác, khách quan và tôn trọng ',
        promptAfter: ' của tác giả gốc.',
        wordBank: ['quyền sở hữu trí tuệ', 'cảm tính cá nhân', 'tin đồn truyền miệng', 'tốc độ đăng tải'],
        correctWord: 'quyền sở hữu trí tuệ',
        explanation: 'Tôn trọng quyền sở hữu trí tuệ và trích nguồn minh bạch giúp môi trường học thuật văn minh và bền vững.',
      },
      {
        id: 'h27-t3',
        type: 'decode',
        title: 'Giải mã thông điệp "Ngọn lửa tri thức"',
        visualCaption: 'Giải mã 3 gợi ý về trách nhiệm truyền thông văn hóa',
        prompt: 'Từ 3 dữ kiện dưới đây, hãy chọn khái niệm trung tâm của Chặng 27:',
        clues: [
          '1. Không cắt ghép sai ngữ cảnh lời thoại nhân vật lịch sử.',
          '2. Ghi chú rõ tài liệu tham khảo và tác giả nguyên tác.',
          '3. Cân nhắc tác động tích cực của sản phẩm tới người đọc.',
        ],
        options: [
          'Đạo đức và trách nhiệm trong sáng tạo tri thức',
          'Chạy theo lượt xem bằng mọi giá',
          'Sáng tạo tách rời thực tế lịch sử',
          'Ẩn giấu nguồn tư liệu tham khảo',
        ],
        correctIndex: 0,
        explanation: 'Cả 3 gợi ý đều hội tụ ở chuẩn mực đạo đức và trách nhiệm khi lan tỏa tri thức.',
      },
    ],
  },
  {
    id: 'heritage-28',
    number: 28,
    badgeCode: 'HERITAGE 28 EXPLORE',
    title: 'Giải mã thử thách',
    subtitle: 'Giải quyết vấn đề',
    accent: 'green',
    evidenceNote: 'Hoàn thành nhiệm vụ phân tích nguyên nhân – giải pháp cho các bài toán bảo tồn di sản.',
    keyPoints: [
      'Quy trình giải quyết vấn đề gồm 4 bước: (1) Xác định đúng vấn đề, (2) Phân tích nguyên nhân gốc rễ, (3) Đề xuất phương án khả thi, (4) Thử nghiệm và đánh giá.',
      'Giải quyết vấn đề trong học tập văn học cần dựa trên bằng chứng từ văn bản và thực tiễn người học.',
      'Biết ưu tiên giải pháp vừa khả thi về nguồn lực vừa tạo tác động bền vững.',
    ],
    keywords: ['Xác định vấn đề', 'Nguyên nhân gốc rễ', 'Giải pháp khả thi', 'Tư duy phản biện'],
    tasks: [
      {
        id: 'h28-t1',
        type: 'match',
        title: 'Ghép nối Vấn đề – Giải pháp tương ứng',
        visualCaption: 'Giải mã thử thách · Xử lý tình huống học tập văn học',
        prompt: 'Ghép mỗi vấn đề thực tế (cột trái) với giải pháp đúng trọng tâm (cột phải):',
        pairs: [
          { id: 'p1', left: 'Học sinh khó nhớ từ Hán Việt trong văn bia cổ', right: 'Xây dựng bộ thẻ từ khóa giải nghĩa kèm ví dụ ngữ cảnh' },
          { id: 'p2', left: 'Khó hình dung làn điệu Chèo Xúy Vân trên trang giấy', right: 'Kết hợp trích đoạn âm thanh – kịch bản phân cảnh trực quan' },
          { id: 'p3', left: 'Hay nhầm lẫn các chi tiết giữa các bộ đề thi thử', right: 'Lập bảng so sánh đối chiếu và gom câu sai để ôn lại' },
        ],
        explanation: 'Giải pháp hiệu quả luôn đánh trúng nguyên nhân gây khó khăn của người học.',
      },
      {
        id: 'h28-t2',
        type: 'decode',
        title: 'Giải mã trình tự 4 bước xử lý thử thách',
        visualCaption: 'Bản đồ tư duy giải quyết vấn đề · Chặng 28',
        prompt: 'Thứ tự hợp lý nhất để giải quyết một vấn đề khi triển khai dự án di sản là gì?',
        clues: [
          'Không thể chọn giải pháp trước khi biết nguyên nhân thực sự.',
          'Sau khi triển khai thử nghiệm cần đo lường phản hồi để cải tiến.',
        ],
        options: [
          'Nhận diện vấn đề -> Phân tích nguyên nhân -> Đề xuất & chọn giải pháp -> Kiểm chứng kết quả',
          'Chọn giải pháp ngẫu nhiên -> Thực hiện -> Tìm hiểu vấn đề sau',
          'Đánh giá kết quả -> Phân tích nguyên nhân -> Bỏ qua bước thử nghiệm',
          'Thực hiện đồng loạt không cần xác định mục tiêu',
        ],
        correctIndex: 0,
        explanation: 'Quy trình 4 bước giúp đội ngũ đi đúng hướng, tiết kiệm thời gian và kiểm chứng được hiệu quả.',
      },
      {
        id: 'h28-t3',
        type: 'fill',
        title: 'Điền khuyết tư duy phân tích',
        visualCaption: 'Chìa khóa tháo gỡ nút thắt ở Chặng 28',
        promptBefore: 'Trước khi đưa ra phương án hành động, nhóm dự án cần tìm ra ',
        promptAfter: ' thay vì chỉ xử lý các biểu hiện bề mặt.',
        wordBank: ['nguyên nhân gốc rễ', 'ý kiến cảm tính', 'chi tiết phụ', 'kết luận vội vàng'],
        correctWord: 'nguyên nhân gốc rễ',
        explanation: 'Tìm đúng nguyên nhân gốc rễ giúp giải pháp giải quyết triệt để vấn đề.',
      },
    ],
  },
  {
    id: 'heritage-29',
    number: 29,
    badgeCode: 'HERITAGE 29 EXPLORE',
    title: 'Tòa soạn sử thi',
    subtitle: 'Giao tiếp và kể chuyện',
    accent: 'orange',
    evidenceNote: 'Hoàn thành nhiệm vụ biên tập câu chuyện truyền cảm hứng và chọn thông điệp phù hợp độc giả.',
    keyPoints: [
      'Nghệ thuật kể chuyện (Storytelling) trong tòa soạn sử thi gồm 3 phần: Mở đầu thu hút, Thân bài giàu chi tiết/xung đột, Kết bài đọng lại thông điệp nhân văn.',
      'Giao tiếp hiệu quả cần xác định đúng đối tượng người nghe/đọc, chọn giọng điệu phù hợp và cấu trúc mạch lạc.',
      'Sử dụng hình ảnh ẩn dụ, chi tiết đắt giá (như ánh sáng bó đuốc trong ngục tối hay nắng chang chang bên bờ sông) để tăng sức gợi.',
    ],
    keywords: ['Storytelling', 'Thông điệp trung tâm', 'Giọng điệu biên tập', 'Chi tiết đắt giá'],
    tasks: [
      {
        id: 'h29-t1',
        type: 'mcq',
        title: 'Biên tập tiêu đề cho ấn phẩm Tòa soạn sử thi',
        visualCaption: 'Bàn biên tập Chặng 29 · Chọn cách dẫn dắt câu chuyện cuốn hút',
        question: 'Để mở đầu bài viết kể lại cảnh Huấn Cao cho chữ viên quản ngục cho độc giả trẻ, cách dẫn nào hiệu quả nhất?',
        options: [
          'Khắc họa sự đối lập giữa mùi hôi ẩm chốn ngục tù và hương thơm mực tàu, ánh sáng bó đuốc tẩm dầu',
          'Liệt kê thuần túy số trang sách giáo khoa và số chữ trong truyện',
          'Sao chép lại danh mục tài liệu tham khảo ngay ở câu mở đầu',
          'Dùng các câu cảm thán chung chung không có chi tiết văn bản',
        ],
        correctIndex: 0,
        explanation: 'Chi tiết tương phản giàu tính tạo hình giúp người đọc bước ngay vào không khí tác phẩm.',
      },
      {
        id: 'h29-t2',
        type: 'fill',
        title: 'Hoàn thiện công thức kể chuyện biên tập',
        visualCaption: 'Cấu trúc bài viết chuẩn Tòa soạn sử thi',
        promptBefore: 'Một câu chuyện có sức lan tỏa luôn đặt ',
        promptAfter: ' làm sợi chỉ đỏ xuyên suốt từ mở đầu đến kết thúc.',
        wordBank: ['thông điệp nhân văn', 'số liệu rời rạc', 'câu từ cầu kỳ', 'chi tiết thừa'],
        correctWord: 'thông điệp nhân văn',
        explanation: 'Thông điệp nhân văn rõ ràng giúp mọi chi tiết kể chuyện kết nối thành một chỉnh thể có ý nghĩa.',
      },
      {
        id: 'h29-t3',
        type: 'match',
        title: 'Ghép nối yếu tố kể chuyện – Tác dụng giao tiếp',
        visualCaption: 'Phân tích kỹ thuật truyền tải tại Tòa soạn sử thi',
        prompt: 'Ghép mỗi kỹ thuật kể chuyện với hiệu quả giao tiếp tương ứng:',
        pairs: [
          { id: 'p1', left: 'Mở đầu bằng một câu hỏi gợi mở', right: 'Kích thích trí tò mò của độc giả ngay từ giây đầu' },
          { id: 'p2', left: 'Sử dụng chi tiết tả thực giàu giác quan', right: 'Giúp người nghe hình dung sống động bối cảnh' },
          { id: 'p3', left: 'Kết bài liên hệ bài học thế hệ trẻ', right: 'Tạo dư âm và kết nối giá trị xưa với hiện tại' },
        ],
        explanation: 'Kết hợp nhịp nhàng mở – thân – kết tạo nên bài truyền thông giàu cảm xúc và thuyết phục.',
      },
    ],
  },
  {
    id: 'heritage-30',
    number: 30,
    badgeCode: 'HERITAGE 30 EXPLORE',
    title: 'Bản lĩnh người dẫn đầu',
    subtitle: 'Lãnh đạo và hợp tác',
    accent: 'blue',
    evidenceNote: 'Hoàn thành nhiệm vụ điều phối nhóm, phân công thế mạnh và xử lý bất đồng.',
    keyPoints: [
      'Người dẫn đầu bản lĩnh biết lắng nghe tích cực, kết nối các thành viên và phân công công việc theo đúng sở trường.',
      'Hợp tác hiệu quả dựa trên mục tiêu chung rõ ràng, minh bạch tiến độ và tôn trọng sự khác biệt.',
      'Khi có xung đột ý kiến trong nhóm dự án văn học, cần tập trung thảo luận giải pháp dựa trên tiêu chí chung chứ không công kích cá nhân.',
    ],
    keywords: ['Điều phối nhóm', 'Lắng nghe tích cực', 'Phân công theo thế mạnh', 'Đồng thuận mục tiêu'],
    tasks: [
      {
        id: 'h30-t1',
        type: 'mcq',
        title: 'Xử lý bất đồng trong nhóm dự án',
        visualCaption: 'Tình huống lãnh đạo Chặng 30 · Hai thành viên tranh luận gay gắt',
        question: 'Hai thành viên trong nhóm tranh luận về việc chọn trích đoạn "Xúy Vân giả dại" hay "Mùa xuân chín" để dàn dựng. Với vai trò trưởng nhóm, bạn nên làm gì?',
        options: [
          'Mời cả hai nêu ưu điểm theo tiêu chí bài tập, cùng cả nhóm biểu quyết chọn phương án tối ưu và phân vai phù hợp',
          'Tự ý quyết định theo sở thích cá nhân mà không giải thích',
          'Đình chỉ thảo luận và yêu cầu hai bạn tự giải quyết riêng',
          'Ủng hộ người thân quen với mình hơn',
        ],
        correctIndex: 0,
        explanation: 'Lắng nghe công bằng, đối chiếu tiêu chí chung và tạo sự đồng thuận là phẩm chất cốt lõi của người dẫn đầu.',
      },
      {
        id: 'h30-t2',
        type: 'match',
        title: 'Phân công nhân sự theo thế mạnh',
        visualCaption: 'Bản lĩnh người dẫn đầu · Tối ưu năng lực đội ngũ',
        prompt: 'Ghép mỗi thành viên theo sở trường với vai trò phù hợp trong dự án:',
        pairs: [
          { id: 'p1', left: 'Bạn giỏi phân tích văn bản & sử liệu', right: 'Phụ trách nội dung học thuật và kiểm chứng trích dẫn' },
          { id: 'p2', left: 'Bạn có năng khiếu mỹ thuật & bố cục', right: 'Phụ trách thiết kế hình ảnh và thẻ minh họa di sản' },
          { id: 'p3', left: 'Bạn tự tin diễn đạt trước đám đông', right: 'Phụ trách thuyết trình và dẫn dắt tương tác lớp' },
        ],
        explanation: 'Đặt đúng người vào đúng việc giúp cả nhóm phát huy tối đa hiệu suất và sự gắn kết.',
      },
      {
        id: 'h30-t3',
        type: 'fill',
        title: 'Điền khuyết tinh thần hợp tác',
        visualCaption: 'Giá trị cốt lõi của Chặng 30',
        promptBefore: 'Sức mạnh của tập thể không đến từ sự áp đặt mà từ tinh thần ',
        promptAfter: ' và trách nhiệm chung với mục tiêu của nhóm.',
        wordBank: ['tôn trọng và lắng nghe', 'cạnh tranh nội bộ', 'làm việc tách rời', 'đùn đẩy trách nhiệm'],
        correctWord: 'tôn trọng và lắng nghe',
        explanation: 'Tôn trọng và lắng nghe là nền tảng xây dựng lòng tin trong mọi tập thể.',
      },
    ],
  },
  {
    id: 'heritage-31',
    number: 31,
    badgeCode: 'HERITAGE 31 EXPLORE',
    title: 'Sân khấu di sản',
    subtitle: 'Biểu đạt và sáng tạo',
    accent: 'green',
    evidenceNote: 'Hoàn thành nhiệm vụ dàn dựng, biểu đạt cảm xúc và kết hợp ngôn ngữ sân khấu.',
    keyPoints: [
      'Sân khấu di sản kết hợp ngôn ngữ hình thể, đài từ (giọng nói, nhịp điệu), âm nhạc dân gian và đạo cụ ước lệ.',
      'Trong nghệ thuật Chèo cổ (như lớp Xúy Vân giả dại), tính ước lệ và cách điệu giúp diễn tả sâu sắc giằng xé nội tâm nhân vật.',
      'Biểu đạt sáng tạo trên sân khấu đòi hỏi cảm nhận chân thật tâm lý nhân vật trước khi thể hiện ra bên ngoài.',
    ],
    keywords: ['Tính ước lệ sân khấu', 'Đài từ & Hình thể', 'Hóa thân nhân vật', 'Nhịp điệu trình diễn'],
    tasks: [
      {
        id: 'h31-t1',
        type: 'decode',
        title: 'Giải mã thủ pháp biểu đạt sân khấu Chèo',
        visualCaption: 'Sân khấu di sản · Quan sát tín hiệu nghệ thuật dân gian',
        prompt: 'Từ 3 dấu hiệu sân khấu sau, hãy xác định đặc trưng nổi bật của lớp diễn Xúy Vân giả dại:',
        clues: [
          '1. Đan xen giữa điệu Con gà rừng, Hát quá giang và Hát ngược.',
          '2. Nhân vật vừa nói lời điên dại vừa lộ khát vọng gia đình bình dị.',
          '3. Động tác tay múa dệt cửi, xe tơ mang tính ước lệ cao.',
        ],
        options: [
          'Nghệ thuật ước lệ kết hợp đa làn điệu để bộc lộ bi kịch tâm lý nửa tỉnh nửa mê',
          'Lối diễn tả thực thuần túy không dùng âm nhạc hay vũ đạo',
          'Chỉ sử dụng đối thoại hiện đại không có làn điệu truyền thống',
          'Nhân vật hoàn toàn vô tư không có xung đột nội tâm',
        ],
        correctIndex: 0,
        explanation: 'Sự kết hợp làn điệu cổ và động tác ước lệ làm nổi bật bi kịch nội tâm sâu sắc của Xúy Vân.',
      },
      {
        id: 'h31-t2',
        type: 'fill',
        title: 'Điền khuyết kỹ năng biểu đạt sân khấu',
        visualCaption: 'Nguyên tắc hóa thân tại Sân khấu di sản (Chặng 31)',
        promptBefore: 'Để phần trình diễn chạm tới khán giả, người diễn cần làm chủ đài từ, ánh mắt và ',
        promptAfter: ' phù hợp với mạch cảm xúc nhân vật.',
        wordBank: ['ngôn ngữ hình thể', 'tốc độ đọc lướt', 'ánh sáng ngẫu nhiên', 'lời thoại tự phát'],
        correctWord: 'ngôn ngữ hình thể',
        explanation: 'Sự thống nhất giữa đài từ, ánh mắt và ngôn ngữ hình thể giúp nhân vật sống động trên sân khấu.',
      },
      {
        id: 'h31-t3',
        type: 'mcq',
        title: 'Lựa chọn đạo cụ ước lệ sân khấu',
        visualCaption: 'Thiết kế tiểu phẩm Sân khấu di sản',
        question: 'Khi dàn dựng trích đoạn văn học trên sân khấu lớp học với đạo cụ tối giản, cách xử lý nào thể hiện tư duy "Biểu đạt và sáng tạo" tốt nhất?',
        options: [
          'Dùng một tấm lụa trắng, cây bút lông và ánh đèn tập trung để gợi không gian phòng giam uy nghiêm trong cảnh cho chữ',
          'Đọc nguyên văn truyện từ đầu đến cuối không phân vai hay biểu cảm',
          'Bỏ qua hoàn toàn không gian ánh sáng và âm thanh',
          'Dùng quá nhiều vật dụng rời rạc không liên quan tới bối cảnh truyện',
        ],
        correctIndex: 0,
        explanation: 'Đạo cụ tối giản nhưng giàu tính biểu tượng giúp tập trung cảm xúc khán giả vào hành động kịch.',
      },
    ],
  },
  {
    id: 'heritage-32',
    number: 32,
    badgeCode: 'HERITAGE 32 EXPLORE',
    title: 'Văn hóa công sở',
    subtitle: 'Ứng xử nghề nghiệp',
    accent: 'orange',
    evidenceNote: 'Hoàn thành nhiệm vụ xử lý chuẩn mực giao tiếp, đúng hẹn và phản hồi chuyên nghiệp.',
    keyPoints: [
      'Văn hóa công sở thể hiện qua 4 trụ cột: Đúng giờ – Trách nhiệm – Giao tiếp chuẩn mực – Tôn trọng bảo mật & quy trình.',
      'Khi gửi email hoặc báo cáo công việc, luôn có tiêu đề rõ ràng, lời chào lịch sự, nội dung súc tích và kiểm tra kỹ trước khi gửi.',
      'Nhận phản hồi góp ý với thái độ cầu thị, cảm ơn người góp ý và chủ động đưa ra hướng khắc phục cụ thể.',
    ],
    keywords: ['Chuẩn mực giao tiếp', 'Đúng hạn (Deadline)', 'Thái độ cầu thị', 'Tác phong chuyên nghiệp'],
    tasks: [
      {
        id: 'h32-t1',
        type: 'mcq',
        title: 'Tình huống giao tiếp chuyên nghiệp',
        visualCaption: 'Văn hóa công sở · Ứng xử khi có nguy cơ trễ hạn nhiệm vụ',
        question: 'Bạn nhận ra mình không thể hoàn thành báo cáo đúng hạn 17h hôm nay do cần bổ sung số liệu kiểm chứng. Cách ứng xử đúng chuẩn nghề nghiệp là gì?',
        options: [
          'Chủ động thông báo sớm cho người phụ trách trước hạn, nêu rõ phần đã xong, lý do và đề xuất mốc giờ hoàn thành mới',
          'Im lặng đợi qua hạn rồi mới gửi bài mà không giải thích',
          'Gửi bản làm vội còn nhiều lỗi sai để kịp giờ rồi tính sau',
          'Đổ lỗi cho đồng đội làm chậm tiến độ chung',
        ],
        correctIndex: 0,
        explanation: 'Chủ động báo sớm, minh bạch tiến độ và cam kết mốc thời gian mới là biểu hiện cao nhất của trách nhiệm nghề nghiệp.',
      },
      {
        id: 'h32-t2',
        type: 'match',
        title: 'Ghép nối tình huống công sở – Cách ứng xử chuẩn',
        visualCaption: 'Bộ quy tắc ứng xử Chặng 32',
        prompt: 'Ghép mỗi tình huống công sở với cách ứng xử chuyên nghiệp tương ứng:',
        pairs: [
          { id: 'p1', left: 'Nhận góp ý chỉnh sửa từ cấp trên/giảng viên', right: 'Lắng nghe, ghi chú cụ thể và phản hồi hướng hoàn thiện' },
          { id: 'p2', left: 'Gửi tài liệu dự án qua email cho đối tác', right: 'Viết tiêu đề rõ ràng, đính kèm đúng tệp và kiểm tra chính tả' },
          { id: 'p3', left: 'Làm việc trong không gian văn phòng chung', right: 'Giữ trật tự, tôn trọng sự tập trung và giữ gìn vệ sinh chung' },
        ],
        explanation: 'Sự tinh tế và nhất quán trong những hành động nhỏ tạo nên uy tín nghề nghiệp lâu dài.',
      },
      {
        id: 'h32-t3',
        type: 'fill',
        title: 'Hoàn thiện phương châm Văn hóa công sở',
        visualCaption: 'Chốt chặng cuối HERITAGE 32 EXPLORE',
        promptBefore: 'Trong môi trường nghề nghiệp hiện đại, năng lực chuyên môn luôn cần song hành cùng ',
        promptAfter: ' và tinh thần giữ chữ tín.',
        wordBank: ['thái độ cầu thị', 'sự im lặng thụ động', 'thói quen tùy tiện', 'cái tôi cố chấp'],
        correctWord: 'thái độ cầu thị',
        explanation: 'Thái độ cầu thị và giữ chữ tín giúp bạn không ngừng tiến bộ và được đồng nghiệp tin cậy.',
      },
    ],
  },
];
