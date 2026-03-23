const engineProfiles = {
  dodge: {
    controls: [
      "Dùng phím mũi tên trái/phải hoặc A/D để di chuyển.",
      "Tránh các vật thể lao tới và sống sót càng lâu càng tốt.",
      "Nhấn Space để chơi lại khi thua."
    ],
    features: ["Gameplay né tránh tốc độ cao", "Điểm tăng theo thời gian sinh tồn", "Phù hợp cho challenge phản xạ"]
  },
  brick: {
    controls: [
      "Di chuyển thanh đỡ bằng chuột hoặc mũi tên trái/phải.",
      "Giữ bóng không rơi xuống dưới màn hình.",
      "Phá sạch gạch để qua vòng."
    ],
    features: ["Arcade cổ điển dễ vào", "Có thể tinh chỉnh số hàng gạch", "Nhịp game tăng dần theo điểm"]
  },
  snake: {
    controls: [
      "Điều hướng bằng mũi tên hoặc W/A/S/D.",
      "Ăn mồi để tăng điểm và tăng độ dài.",
      "Đụng tường hoặc thân mình là thua."
    ],
    features: ["Tăng tốc theo thời gian", "Điểm số rõ ràng", "Phong cách classic hiện đại hóa"]
  },
  memory: {
    controls: [
      "Bấm để mở hai thẻ mỗi lượt.",
      "Ghép đúng thì cặp thẻ được giữ mở.",
      "Hoàn thành toàn bộ cặp để thắng."
    ],
    features: ["Rất hợp cho mobile", "Dễ biến thể theo theme", "Rèn trí nhớ ngắn hạn"]
  },
  merge: {
    controls: [
      "Dùng phím mũi tên hoặc cụm nút điều hướng.",
      "Gộp các ô cùng giá trị để tạo số lớn hơn.",
      "Hết nước đi hợp lệ là game over."
    ],
    features: ["Gameplay gây nghiện kiểu 2048", "Điểm số tăng theo merge", "Dễ làm event challenge theo target"]
  },
  tic: {
    controls: [
      "Bạn là X, máy là O.",
      "Chọn ô trống để đi nước.",
      "Tạo 3 ô liên tiếp để thắng."
    ],
    features: ["Luật đơn giản", "Chơi nhanh từng ván", "Dễ nâng cấp AI sau này"]
  },
  reflex: {
    controls: [
      "Bấm đúng mục tiêu vừa xuất hiện.",
      "Mỗi lần trúng sẽ đổi vị trí mục tiêu.",
      "Ghi nhiều điểm nhất trước khi hết giờ."
    ],
    features: ["Kiểm tra tốc độ tay mắt", "Chạy tốt trên desktop", "Phù hợp cho bảng xếp hạng local"]
  },
  word: {
    controls: [
      "Nhìn chữ cái bị xáo trộn và nhập từ đúng.",
      "Có thể bỏ qua nếu bí.",
      "Hoàn thành càng nhiều vòng càng tốt trước khi hết giờ."
    ],
    features: ["Anagram gameplay", "Dễ đổi word bank theo theme", "Hợp cho học nhẹ và giải trí"]
  },
  simon: {
    controls: [
      "Nhấn Bắt đầu để xem chuỗi màu.",
      "Lặp lại đúng thứ tự các ô sáng lên.",
      "Sai một bước là phải chơi lại."
    ],
    features: ["Sequence memory rõ ràng", "Cảm giác arcade điện tử", "Tăng cấp rất tự nhiên"]
  },
  code: {
    controls: [
      "Nhập 4 chữ số khác nhau.",
      "Dựa vào gợi ý đúng vị trí và đúng số sai vị trí.",
      "Giải mã trước khi hết lượt."
    ],
    features: ["Logic deduction hấp dẫn", "Cực hợp cho trang chi tiết có log", "Không cần asset nặng"]
  },
  mine: {
    controls: [
      "Bấm vào ô để mở.",
      "Số hiện ra cho biết số mìn xung quanh.",
      "Mở hết ô an toàn để chiến thắng."
    ],
    features: ["Mini minesweeper dễ gây nghiện", "Có thể tăng kích thước bàn", "Rất hợp để làm mode daily"]
  },
  typing: {
    controls: [
      "Gõ lại chính xác từ hiển thị.",
      "Mỗi từ đúng sẽ cộng điểm và chuyển từ tiếp theo.",
      "Hoàn thành càng nhiều từ càng tốt trước khi hết giờ."
    ],
    features: ["Tăng nhịp rất rõ", "Rèn phản xạ bàn phím", "Dễ thêm nhiều bộ từ mới"]
  }
};

const palettePool = {
  cyan: ["#4ef2c2", "#59c6ff", "#07111d"],
  amber: ["#ffbf66", "#ff7a66", "#20130a"],
  blue: ["#59c6ff", "#6b7cff", "#091220"],
  coral: ["#ff7a66", "#ff4d7a", "#1b0f18"],
  lime: ["#6dff94", "#4ef2c2", "#08161a"],
  violet: ["#9e82ff", "#59c6ff", "#10142a"],
  sunset: ["#ffbf66", "#ff7a66", "#1a1010"],
  neon: ["#4ef2c2", "#7cf2d8", "#06141a"]
};

const rawGames = [
  { id: "galaxy-dodge", title: "Galaxy Dodge", engine: "dodge", genre: "Action", difficulty: "Dễ làm quen", summary: "Né thiên thạch trong không gian neon.", description: "Phiên bản dodge gốc của portal, nhịp nhanh và rất hợp để vào chơi ngay.", palette: "cyan", spotlight: true, challengeTarget: 90, reward: "Badge Pilot", settings: { speed: 1, spawn: 1, scene: "space" } },
  { id: "asteroid-rush", title: "Asteroid Rush", engine: "dodge", genre: "Action", difficulty: "Nhanh hơn", summary: "Thiên thạch dày và rơi gắt hơn.", description: "Biến thể tốc độ cao của dodge mode, dành cho người thích phản xạ căng hơn bản gốc.", palette: "violet", spotlight: true, challengeTarget: 120, reward: "Badge Asteroid", settings: { speed: 1.15, spawn: 1.18, scene: "space" } },
  { id: "cyber-lane", title: "Cyber Lane", engine: "dodge", genre: "Action", difficulty: "Trung bình", summary: "Lướt qua làn sáng và drone va chạm.", description: "Bối cảnh cyber lane với chuyển động dày hơn, tạo cảm giác arcade hiện đại.", palette: "blue", spotlight: false, challengeTarget: 110, reward: "Badge Drift", settings: { speed: 1.06, spawn: 1.08, scene: "city" } },
  { id: "lava-escape", title: "Lava Escape", engine: "dodge", genre: "Action", difficulty: "Khó", summary: "Đá nóng và tro lửa lao tới liên tục.", description: "Một bản dodge mang màu nhiệt, khó hơn và dễ tạo cảm giác sinh tồn hơn.", palette: "sunset", spotlight: false, challengeTarget: 130, reward: "Badge Ember", settings: { speed: 1.2, spawn: 1.2, scene: "lava" } },

  { id: "brick-storm", title: "Brick Storm", engine: "brick", genre: "Arcade", difficulty: "Canh góc đánh", summary: "Đập gạch cổ điển với tông neon.", description: "Game phá gạch tiêu chuẩn, vào là hiểu luật và chơi rất trơn tay.", palette: "cyan", spotlight: true, challengeTarget: 140, reward: "Badge Breaker", settings: { rows: 5, cols: 8, lives: 3 } },
  { id: "prism-breaker", title: "Prism Breaker", engine: "brick", genre: "Arcade", difficulty: "Nhiều gạch", summary: "Bàn gạch dày và màu nổi hơn.", description: "Biến thể nhiều hàng gạch hơn để kéo dài cảm giác phá hủy trong từng màn.", palette: "violet", spotlight: false, challengeTarget: 180, reward: "Badge Prism", settings: { rows: 6, cols: 8, lives: 3 } },
  { id: "lava-paddle", title: "Lava Paddle", engine: "brick", genre: "Arcade", difficulty: "Căng tay", summary: "Bóng nóng và phản hồi nhanh hơn.", description: "Bản phá gạch thiên về tốc độ, đòi hỏi phản xạ paddle chuẩn hơn.", palette: "sunset", spotlight: false, challengeTarget: 200, reward: "Badge Lava", settings: { rows: 6, cols: 9, lives: 2 } },

  { id: "snake-neon", title: "Snake Neon", engine: "snake", genre: "Classic", difficulty: "Tăng tốc dần", summary: "Rắn săn mồi với phong cách neon.", description: "Một trong những game dễ nghiện nhất trong portal, nhịp chơi mượt và rõ ràng.", palette: "blue", spotlight: true, challengeTarget: 80, reward: "Badge Snake", settings: { interval: 110, theme: "neon" } },
  { id: "jungle-worm", title: "Jungle Worm", engine: "snake", genre: "Classic", difficulty: "Dài nhanh", summary: "Phiên bản snake tông xanh lá năng động.", description: "Giữ gameplay rắn kinh điển nhưng đổi nhịp và màu để cảm giác mới hơn.", palette: "lime", spotlight: false, challengeTarget: 90, reward: "Badge Jungle", settings: { interval: 100, theme: "jungle" } },
  { id: "byte-serpent", title: "Byte Serpent", engine: "snake", genre: "Classic", difficulty: "Khó", summary: "Grid gắt hơn và tốc độ áp lực hơn.", description: "Biến thể snake cho người đã quen nhịp cơ bản và muốn thử phản xạ cao hơn.", palette: "violet", spotlight: false, challengeTarget: 100, reward: "Badge Byte", settings: { interval: 92, theme: "byte" } },

  { id: "memory-flip", title: "Memory Flip", engine: "memory", genre: "Puzzle", difficulty: "Trí nhớ nhanh", summary: "Lật thẻ ghép cặp biểu tượng công nghệ.", description: "Puzzle trí nhớ cơ bản nhưng nhìn gọn, hợp mọi độ tuổi và chạy tốt trên mobile.", palette: "amber", spotlight: false, challengeTarget: 500, reward: "Badge Memory", settings: { symbolSet: ["JS", "AI", "GO", "XP", "BOT", "LAB", "PVP", "RUN"] } },
  { id: "emoji-recall", title: "Emoji Recall", engine: "memory", genre: "Puzzle", difficulty: "Vui mắt", summary: "Ghép cặp biểu tượng emoji theo theme arcade.", description: "Biến thể vui và rất hợp làm thumbnail/game casual ở portal dạng Y8.", palette: "coral", spotlight: false, challengeTarget: 500, reward: "Badge Emoji", settings: { symbolSet: ["😀", "🚀", "⚡", "🎮", "🌟", "🔥", "🧠", "🌀"] } },
  { id: "glyph-match", title: "Glyph Match", engine: "memory", genre: "Puzzle", difficulty: "Quan sát kỹ", summary: "Bộ ký hiệu hình học trông giống nhau.", description: "Khó hơn vì nhiều glyph hơi giống nhau, bắt buộc người chơi tập trung nhiều hơn.", palette: "blue", spotlight: false, challengeTarget: 600, reward: "Badge Glyph", settings: { symbolSet: ["△", "◇", "⬡", "◉", "✦", "✧", "⬢", "◎"] } },

  { id: "merge-2048", title: "2048 Rush", engine: "merge", genre: "Puzzle", difficulty: "Chiến thuật", summary: "Gộp ô số kiểu 2048 hiện đại.", description: "Game chiến thuật ngắn gọn nhưng gây nghiện, rất hợp làm trụ cột cho cổng game casual.", palette: "coral", spotlight: true, challengeTarget: 600, reward: "Badge Merge", settings: { target: 2048 } },
  { id: "nova-merge", title: "Nova Merge", engine: "merge", genre: "Puzzle", difficulty: "Kiểm soát góc", summary: "Bản 2048 đổi màu và mục tiêu cao hơn.", description: "Cảm giác tương tự 2048 nhưng theme sáng và áp lực target cao hơn chút.", palette: "cyan", spotlight: false, challengeTarget: 800, reward: "Badge Nova", settings: { target: 4096 } },
  { id: "stack-shift", title: "Stack Shift", engine: "merge", genre: "Puzzle", difficulty: "Bền tay", summary: "Chơi chắc nhịp để tránh nghẽn bàn cờ.", description: "Biến thể merge tối ưu cho người thích tính toán nước đi dài hơi hơn.", palette: "amber", spotlight: false, challengeTarget: 700, reward: "Badge Stack", settings: { target: 2048 } },

  { id: "tic-tac-arena", title: "Tic-Tac Arena", engine: "tic", genre: "Strategy", difficulty: "Đấu với máy", summary: "Cờ caro 3x3 phong cách neon.", description: "Ván ngắn, dễ hiểu và rất hợp cho người muốn chơi nhanh vài trận giải trí.", palette: "blue", spotlight: false, challengeTarget: 200, reward: "Badge Grid", settings: {} },
  { id: "grid-clash", title: "Grid Clash", engine: "tic", genre: "Strategy", difficulty: "Máy khó chịu", summary: "Biến thể cùng luật nhưng tông chiến thuật hơn.", description: "Giữ luật 3x3 nhưng làm lại mood và hơi tăng áp lực quyết định khi chơi.", palette: "violet", spotlight: false, challengeTarget: 200, reward: "Badge Clash", settings: {} },

  { id: "reflex-arena", title: "Reflex Arena", engine: "reflex", genre: "Reflex", difficulty: "Tốc độ cao", summary: "Bấm mục tiêu thật nhanh trong 25 giây.", description: "Trò chơi phản xạ ngắn gọn, dễ lên leaderboard local và rất hợp cho daily challenge.", palette: "neon", spotlight: true, challengeTarget: 20, reward: "Badge Reflex", settings: { time: 25, targetSize: 72 } },
  { id: "tap-blitz", title: "Tap Blitz", engine: "reflex", genre: "Reflex", difficulty: "Nhanh hơn", summary: "Target nhỏ hơn và xuất hiện gắt hơn.", description: "Biến thể phản xạ khó hơn với mục tiêu nhỏ để tăng độ căng tay mắt.", palette: "coral", spotlight: false, challengeTarget: 24, reward: "Badge Blitz", settings: { time: 22, targetSize: 60 } },
  { id: "orbit-pulse", title: "Orbit Pulse", engine: "reflex", genre: "Reflex", difficulty: "Chuẩn click", summary: "Target di chuyển trong vùng tối sci-fi.", description: "Tạo cảm giác target tracking rõ hơn so với reflex mode gốc.", palette: "violet", spotlight: false, challengeTarget: 22, reward: "Badge Orbit", settings: { time: 24, targetSize: 66 } },

  { id: "word-sprint", title: "Word Sprint", engine: "word", genre: "Word", difficulty: "Đoán nhanh", summary: "Anagram tiếng Anh ngắn gọn và vui.", description: "Một game chữ nhẹ, gọn, hợp cho portal casual giữa các game tốc độ cao.", palette: "amber", spotlight: false, challengeTarget: 450, reward: "Badge Word", settings: { wordBank: "default" } },
  { id: "anagram-blitz", title: "Anagram Blitz", engine: "word", genre: "Word", difficulty: "Áp lực hơn", summary: "Từ khó hơn, nhịp nhanh hơn, rất hợp challenge.", description: "Phiên bản chữ có tốc độ mạnh hơn và ngân hàng từ hơi khó hơn bản gốc.", palette: "coral", spotlight: false, challengeTarget: 500, reward: "Badge Lex", settings: { wordBank: "hard" } },
  { id: "quiz-lex", title: "Quiz Lex", engine: "word", genre: "Word", difficulty: "Suy luận", summary: "Đoán từ với hint rõ hơn nhưng câu chữ khó hơn.", description: "Phù hợp với người thích puzzle chữ hơn là phản xạ thuần túy.", palette: "blue", spotlight: false, challengeTarget: 450, reward: "Badge Quiz", settings: { wordBank: "mixed" } },

  { id: "simon-pulse", title: "Simon Pulse", engine: "simon", genre: "Memory", difficulty: "Nhớ chuỗi", summary: "Ghi nhớ chuỗi màu tăng dần qua từng level.", description: "Một game sequence memory rất hợp cho thumbnail sáng, nổi và nhìn xịn trên portal.", palette: "neon", spotlight: false, challengeTarget: 500, reward: "Badge Sequence", settings: {} },
  { id: "color-echo", title: "Color Echo", engine: "simon", genre: "Memory", difficulty: "Chuỗi dài hơn", summary: "Giữ đúng nhịp màu trong giao diện synthwave.", description: "Biến thể theme khác của Simon để làm dày catalog mà gameplay vẫn chắc tay.", palette: "violet", spotlight: false, challengeTarget: 600, reward: "Badge Echo", settings: {} },

  { id: "code-breaker", title: "Code Breaker", engine: "code", genre: "Logic", difficulty: "Suy luận số", summary: "Giải mã 4 số với các gợi ý logic.", description: "Logic game có chiều sâu tốt, cực hợp trang chi tiết có log đoán từng lượt.", palette: "blue", spotlight: true, challengeTarget: 360, reward: "Badge Cipher", settings: { attempts: 8 } },
  { id: "cipher-hunt", title: "Cipher Hunt", engine: "code", genre: "Logic", difficulty: "Khó hơn", summary: "Độ khó suy luận cao hơn và cảm giác căng hơn.", description: "Biến thể code-breaking cho người thích kiểu game đoán mã theo dữ kiện.", palette: "amber", spotlight: false, challengeTarget: 420, reward: "Badge Hunt", settings: { attempts: 7 } },

  { id: "minefield-mini", title: "Minefield Mini", engine: "mine", genre: "Skill", difficulty: "Đọc lưới", summary: "Minesweeper mini trên bàn 5x5.", description: "Giữ cảm giác dọn mìn nhưng đủ gọn để chơi nhanh trong một cổng game casual.", palette: "amber", spotlight: false, challengeTarget: 300, reward: "Badge Mine", settings: { size: 5, bombs: 5 } },
  { id: "bomb-sweep", title: "Bomb Sweep", engine: "mine", genre: "Skill", difficulty: "Rậm mìn hơn", summary: "Bản dày mìn hơn, cần đọc số chuẩn hơn.", description: "Tăng nhẹ độ khó và hợp để thử thách người đã quen Minefield Mini.", palette: "coral", spotlight: false, challengeTarget: 360, reward: "Badge Sweep", settings: { size: 5, bombs: 6 } },

  { id: "typing-turbo", title: "Typing Turbo", engine: "typing", genre: "Typing", difficulty: "Tốc độ tay", summary: "Gõ nhanh từ hiển thị trong 30 giây.", description: "Typing game nhanh, nhìn tốt trên desktop và cực hợp cho khu challenge/leaderboard local.", palette: "cyan", spotlight: true, challengeTarget: 400, reward: "Badge Typing", settings: { time: 30, pack: "tech" } },
  { id: "rapid-keys", title: "Rapid Keys", engine: "typing", genre: "Typing", difficulty: "Tốc độ cao", summary: "Word pack ngắn nhưng đổi liên tục.", description: "Biến thể typing thiên về tốc độ và độ tập trung ngắn hạn.", palette: "lime", spotlight: false, challengeTarget: 450, reward: "Badge Rapid", settings: { time: 28, pack: "short" } },
  { id: "speed-words", title: "Speed Words", engine: "typing", genre: "Typing", difficulty: "Bền tay", summary: "Gõ từ dài hơn với áp lực thời gian.", description: "Dành cho người đã quen typing cơ bản và muốn thử độ đều tay hơn.", palette: "violet", spotlight: false, challengeTarget: 480, reward: "Badge Speed", settings: { time: 32, pack: "long" } }
];

const bonusGames = [
  { id: "meteor-sprint", title: "Meteor Sprint", engine: "dodge", genre: "Action", difficulty: "Nhanh", summary: "Làn thiên thạch siêu dày với nhịp sprint.", description: "Biến thể dodge tốc độ cao dành cho người thích cảm giác sống sót căng hơn bản thường.", palette: "blue", spotlight: false, challengeTarget: 140, reward: "Badge Meteor", settings: { speed: 1.24, spawn: 1.28, scene: "space" } },
  { id: "quantum-drift", title: "Quantum Drift", engine: "dodge", genre: "Action", difficulty: "Khó", summary: "Lướt qua chướng ngại trong đường hầm lượng tử.", description: "Tạo cảm giác lao đi trong đường hầm sáng với tiết tấu gắt và vùng né hẹp hơn.", palette: "neon", spotlight: true, challengeTarget: 150, reward: "Badge Quantum", settings: { speed: 1.3, spawn: 1.22, scene: "space" } },
  { id: "shadow-lane", title: "Shadow Lane", engine: "dodge", genre: "Action", difficulty: "Trung bình", summary: "Đường đua tối với chướng ngại neon đâm tới.", description: "Giữ core dodge nhưng đổi mood sang lane runner tối hơn và tạo cảm giác cyber sâu hơn.", palette: "coral", spotlight: false, challengeTarget: 135, reward: "Badge Shadow", settings: { speed: 1.1, spawn: 1.14, scene: "city" } },

  { id: "pixel-smasher", title: "Pixel Smasher", engine: "brick", genre: "Arcade", difficulty: "Canh bóng", summary: "Phá gạch phong cách pixel arcade.", description: "Bản brick với cảm giác pixel cũ nhưng hiệu ứng màu vẫn hiện đại và sạch mắt.", palette: "amber", spotlight: false, challengeTarget: 190, reward: "Badge Pixel", settings: { rows: 6, cols: 8, lives: 3 } },
  { id: "sky-breaker", title: "Sky Breaker", engine: "brick", genre: "Arcade", difficulty: "Dày gạch", summary: "Sân gạch nhiều lớp trong nền trời điện tử.", description: "Cho người chơi muốn một màn brick dài hơi hơn và cần canh góc sâu hơn.", palette: "cyan", spotlight: false, challengeTarget: 220, reward: "Badge Sky", settings: { rows: 7, cols: 9, lives: 2 } },
  { id: "neon-paddle", title: "Neon Paddle", engine: "brick", genre: "Arcade", difficulty: "Phản xạ", summary: "Paddle sáng và bóng đi nhanh hơn.", description: "Nhịp brick tăng tốc rõ, hợp để làm mode arcade cường độ cao trong portal.", palette: "violet", spotlight: true, challengeTarget: 210, reward: "Badge Neon", settings: { rows: 6, cols: 9, lives: 2 } },

  { id: "turbo-viper", title: "Turbo Viper", engine: "snake", genre: "Classic", difficulty: "Khó", summary: "Rắn turbo trong grid tốc độ cao.", description: "Bản snake gắt nhịp hơn, phù hợp cho người đã quen core movement cơ bản.", palette: "neon", spotlight: false, challengeTarget: 120, reward: "Badge Viper", settings: { interval: 86, theme: "turbo" } },
  { id: "grid-python", title: "Grid Python", engine: "snake", genre: "Classic", difficulty: "Ổn định", summary: "Rắn phong cách board grid lạnh.", description: "Giữ gameplay dễ vào nhưng đổi màu và tiết tấu để thư viện nhìn nhiều vị hơn.", palette: "blue", spotlight: false, challengeTarget: 95, reward: "Badge Python", settings: { interval: 106, theme: "grid" } },
  { id: "circuit-snake", title: "Circuit Snake", engine: "snake", genre: "Classic", difficulty: "Nhanh dần", summary: "Ăn node trong mạch điện tử.", description: "Biến thể snake neon-circuit giúp nhóm classic có thêm một mood rất khác.", palette: "lime", spotlight: false, challengeTarget: 110, reward: "Badge Circuit", settings: { interval: 98, theme: "circuit" } },

  { id: "icon-memory", title: "Icon Memory", engine: "memory", genre: "Puzzle", difficulty: "Dễ vào", summary: "Ghép cặp biểu tượng UI hiện đại.", description: "Một bản memory cực hợp portal vì thumbnail nhìn rõ, luật đơn giản và ai cũng chơi được.", palette: "cyan", spotlight: false, challengeTarget: 520, reward: "Badge Icon", settings: { symbolSet: ["UI", "UX", "DB", "AI", "VR", "AR", "ID", "OS"] } },
  { id: "arcade-pairs", title: "Arcade Pairs", engine: "memory", genre: "Puzzle", difficulty: "Quan sát", summary: "Ghép các icon arcade rực màu.", description: "Bản memory vui mắt, phù hợp để lấp thư viện casual với nhịp ngắn.", palette: "sunset", spotlight: false, challengeTarget: 540, reward: "Badge Pairs", settings: { symbolSet: ["PAD", "JOY", "HP", "XP", "BGM", "SFX", "HP+", "GO!"] } },
  { id: "flash-cards", title: "Flash Cards", engine: "memory", genre: "Puzzle", difficulty: "Khó hơn", summary: "Bộ thẻ sáng chớp khiến nhớ cặp khó hơn.", description: "Tăng nhẹ áp lực nhận diện để mode memory không chỉ là bản reskin đơn giản.", palette: "violet", spotlight: false, challengeTarget: 580, reward: "Badge Flash", settings: { symbolSet: ["♦", "♣", "♠", "♥", "★", "✚", "◼", "⬢"] } },

  { id: "glow-2048", title: "Glow 2048", engine: "merge", genre: "Puzzle", difficulty: "Chiến thuật", summary: "Bàn merge sáng kiểu synthwave.", description: "Một bản 2048 nhìn sang hơn với tông màu sáng mạnh và target cao hơn.", palette: "neon", spotlight: false, challengeTarget: 900, reward: "Badge Glow", settings: { target: 4096 } },
  { id: "crystal-merge", title: "Crystal Merge", engine: "merge", genre: "Puzzle", difficulty: "Bền tay", summary: "Các ô merge như khối pha lê.", description: "Làm nhóm merge dày thêm với một mood trong hơn, chậm mà chắc hơn.", palette: "blue", spotlight: false, challengeTarget: 850, reward: "Badge Crystal", settings: { target: 4096 } },
  { id: "power-stack", title: "Power Stack", engine: "merge", genre: "Puzzle", difficulty: "Kiểm soát", summary: "Giữ góc và nuôi stack để lên mốc cao.", description: "Biến thể hợp người chơi thích tích lũy ô lớn thay vì đi nước liều.", palette: "amber", spotlight: false, challengeTarget: 880, reward: "Badge Power", settings: { target: 4096 } },

  { id: "xo-rush", title: "XO Rush", engine: "tic", genre: "Strategy", difficulty: "Nhanh", summary: "XO cực nhanh với AI phản đòn rõ hơn.", description: "Tăng nhịp và tạo cảm giác thi đấu nhanh, hợp thư viện strategy ngắn.", palette: "coral", spotlight: false, challengeTarget: 220, reward: "Badge XO", settings: {} },
  { id: "arena-xo", title: "Arena XO", engine: "tic", genre: "Strategy", difficulty: "Máy gắt", summary: "Phiên bản tic-tac hiện đại và khó chịu hơn.", description: "Giữ luật đơn nhưng mood combat khiến game có cảm giác căng hơn.", palette: "cyan", spotlight: false, challengeTarget: 240, reward: "Badge Arena", settings: {} },

  { id: "quick-target", title: "Quick Target", engine: "reflex", genre: "Reflex", difficulty: "Khá khó", summary: "Mục tiêu bật nhanh và thời gian ngắn.", description: "Bản reflex ép tốc độ tay mắt cao hơn, cực hợp leaderboard.", palette: "amber", spotlight: false, challengeTarget: 26, reward: "Badge Quick", settings: { time: 20, targetSize: 58 } },
  { id: "nova-click", title: "Nova Click", engine: "reflex", genre: "Reflex", difficulty: "Chuẩn tay", summary: "Target bùng sáng như nova rồi biến mất.", description: "Mang lại cảm giác click dứt khoát hơn so với reflex bản thường.", palette: "cyan", spotlight: true, challengeTarget: 25, reward: "Badge Nova Click", settings: { time: 23, targetSize: 62 } },
  { id: "laser-reflex", title: "Laser Reflex", engine: "reflex", genre: "Reflex", difficulty: "Khó", summary: "Mục tiêu nhỏ và dạt xa liên tục.", description: "Phiên bản phản xạ khó hơn để tăng chiều sâu cho cụm reflex.", palette: "violet", spotlight: false, challengeTarget: 28, reward: "Badge Laser", settings: { time: 24, targetSize: 54 } },

  { id: "spell-rush", title: "Spell Rush", engine: "word", genre: "Word", difficulty: "Nhanh", summary: "Anagram tốc độ cao với hint ngắn.", description: "Bản word nhịp nhanh hơn để nhóm chữ bớt hiền và chơi cuốn hơn.", palette: "lime", spotlight: false, challengeTarget: 520, reward: "Badge Spell", settings: { wordBank: "hard" } },
  { id: "vocab-loop", title: "Vocab Loop", engine: "word", genre: "Word", difficulty: "Vừa", summary: "Đoán từ theo vòng lặp gợi ý rõ hơn.", description: "Tạo một nhịp chơi chữ cân bằng, hợp người mới vào cụm word.", palette: "cyan", spotlight: false, challengeTarget: 480, reward: "Badge Vocab", settings: { wordBank: "default" } },
  { id: "lexi-flip", title: "Lexi Flip", engine: "word", genre: "Word", difficulty: "Suy luận", summary: "Từ xáo trộn nhưng hint lắt léo hơn.", description: "Giữ thư viện word luôn đa dạng bằng một biến thể thiên suy luận hơn.", palette: "violet", spotlight: false, challengeTarget: 540, reward: "Badge Lexi", settings: { wordBank: "mixed" } },

  { id: "tone-sequence", title: "Tone Sequence", engine: "simon", genre: "Memory", difficulty: "Trung bình", summary: "Nhớ chuỗi màu với nhịp synthwave.", description: "Thêm một bản Simon rất hợp với hiệu ứng âm thanh và layout detail page.", palette: "coral", spotlight: false, challengeTarget: 620, reward: "Badge Tone", settings: {} },
  { id: "pulse-memory", title: "Pulse Memory", engine: "simon", genre: "Memory", difficulty: "Khó", summary: "Chuỗi tăng dài nhanh hơn và dễ rối hơn.", description: "Để nhóm simon có thêm biến thể thực sự khó cho người chơi thích sequence memory.", palette: "blue", spotlight: false, challengeTarget: 700, reward: "Badge Pulse", settings: {} },

  { id: "logic-vault", title: "Logic Vault", engine: "code", genre: "Logic", difficulty: "Khó", summary: "Giải mã kho số với ít lượt hơn.", description: "Bản code breaker căng hơn nhờ giảm số lần đoán, phù hợp người thích suy luận chuẩn.", palette: "violet", spotlight: false, challengeTarget: 460, reward: "Badge Vault", settings: { attempts: 6 } },
  { id: "number-lock", title: "Number Lock", engine: "code", genre: "Logic", difficulty: "Cân bằng", summary: "Khoá số với log suy luận gọn hơn.", description: "Giữ gameplay đoán mã nhưng mood hi-tech hơn để thư viện logic có thêm màu.", palette: "cyan", spotlight: false, challengeTarget: 400, reward: "Badge Lock", settings: { attempts: 7 } },

  { id: "mine-radar", title: "Mine Radar", engine: "mine", genre: "Skill", difficulty: "Khó", summary: "Bản mìn dày và cần đọc số kỹ hơn.", description: "Tăng độ khó vừa đủ để nhóm mine không chỉ có các bàn quá dễ.", palette: "violet", spotlight: false, challengeTarget: 420, reward: "Badge Radar", settings: { size: 6, bombs: 7 } },
  { id: "safe-grid", title: "Safe Grid", engine: "mine", genre: "Skill", difficulty: "Thông minh", summary: "Bàn mìn rộng hơn nhưng nhịp vẫn gọn.", description: "Một biến thể balance hơn cho người thích suy luận lưới trong portal.", palette: "lime", spotlight: false, challengeTarget: 440, reward: "Badge Safe", settings: { size: 6, bombs: 6 } },

  { id: "key-storm", title: "Key Storm", engine: "typing", genre: "Typing", difficulty: "Rất nhanh", summary: "Các từ ngắn dồn dập liên tục.", description: "Đẩy typing thành mode phản xạ cao hơn, hợp người chơi máy tính bàn.", palette: "coral", spotlight: true, challengeTarget: 520, reward: "Badge Storm", settings: { time: 26, pack: "short" } },
  { id: "type-dash", title: "Type Dash", engine: "typing", genre: "Typing", difficulty: "Đều tay", summary: "Gõ bền trong nhịp dash dài hơn.", description: "Bản typing thiên endurance giúp cụm bàn phím có thêm một mode khác hẳn.", palette: "blue", spotlight: false, challengeTarget: 560, reward: "Badge Dash", settings: { time: 34, pack: "long" } }
];

const allGamesCatalog = [...rawGames, ...bonusGames];

export const games = allGamesCatalog.map((game, index) => ({
  ...game,
  colors: palettePool[game.palette] || palettePool.cyan,
  controls: engineProfiles[game.engine].controls,
  features: engineProfiles[game.engine].features,
  players: game.engine === "tic" ? "1 vs AI" : "1 người",
  duration: ["1-2 phút", "2-4 phút", "3-5 phút"][index % 3],
  releaseLabel: index < 12 ? "Core line" : index < 24 ? "Fresh drop" : index < 42 ? "New wave" : "Ultra drop"
}));

export function getGameById(gameId) {
  return games.find((game) => game.id === gameId) || games[0];
}

export function getGenres() {
  return ["all", ...new Set(games.map((game) => game.genre))];
}

export function getRelatedGames(gameId, limit = 6) {
  const game = getGameById(gameId);
  return games
    .filter((item) => item.id !== gameId)
    .sort((left, right) => {
      const leftScore = Number(left.genre === game.genre) + Number(left.engine === game.engine) + Number(left.spotlight);
      const rightScore = Number(right.genre === game.genre) + Number(right.engine === game.engine) + Number(right.spotlight);
      return rightScore - leftScore;
    })
    .slice(0, limit);
}

function loadJson(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || JSON.stringify(fallback));
    return value && typeof value === "object" ? value : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    // Ignore storage issues in restricted environments.
  }
}

export function getBestScores() {
  return loadJson("playverse:best-scores", {});
}

export function getBestScore(gameId) {
  return getBestScores()[gameId] || 0;
}

export function setBestScore(gameId, score) {
  const best = getBestScores();
  const nextScore = Math.max(0, Math.floor(score));
  if (nextScore > (best[gameId] || 0)) {
    best[gameId] = nextScore;
    saveJson("playverse:best-scores", best);
    return nextScore;
  }
  return best[gameId] || 0;
}

export function getFavorites() {
  const value = loadJson("playverse:favorites", []);
  return Array.isArray(value) ? value : [];
}

export function toggleFavorite(gameId) {
  const favorites = getFavorites();
  const next = favorites.includes(gameId)
    ? favorites.filter((id) => id !== gameId)
    : [gameId, ...favorites.filter((id) => id !== gameId)].slice(0, 12);
  saveJson("playverse:favorites", next);
  return next;
}

export function getRecentGames() {
  const value = loadJson("playverse:recent", []);
  return Array.isArray(value) ? value : [];
}

export function rememberGame(gameId) {
  const recent = [gameId, ...getRecentGames().filter((id) => id !== gameId)].slice(0, 8);
  saveJson("playverse:recent", recent);
  return recent;
}

export function getPlayCounts() {
  return loadJson("playverse:play-counts", {});
}

export function incrementPlayCount(gameId) {
  const counts = getPlayCounts();
  counts[gameId] = (counts[gameId] || 0) + 1;
  saveJson("playverse:play-counts", counts);
  return counts;
}

export function getChallengeHistory() {
  return loadJson("playverse:challenge-history", {});
}

export function buildTodayChallenge() {
  const now = new Date();
  const localKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now - start) / 86400000);
  const game = games[dayOfYear % games.length];
  return {
    key: localKey,
    game,
    target: game.challengeTarget,
    reward: game.reward
  };
}

export function markChallengeComplete(challengeKey) {
  const history = getChallengeHistory();
  history[challengeKey] = true;
  saveJson("playverse:challenge-history", history);
  return history;
}

export function isChallengeComplete(challengeKey) {
  return Boolean(getChallengeHistory()[challengeKey]);
}

export function getTotalBestScore() {
  return Object.values(getBestScores()).reduce((total, value) => total + value, 0);
}

export function getReviewsMap() {
  return loadJson("playverse:reviews", {});
}

export function getGameReviews(gameId) {
  const reviews = getReviewsMap()[gameId] || [];
  return Array.isArray(reviews) ? [...reviews].sort((left, right) => (right.createdAt || 0) - (left.createdAt || 0)) : [];
}

export function addGameReview(gameId, rating, text) {
  const reviewMap = getReviewsMap();
  const nextReview = {
    id: `${gameId}-${Date.now()}`,
    rating: Math.max(1, Math.min(5, Math.floor(rating || 0))),
    text: String(text || "").trim(),
    createdAt: Date.now()
  };
  const current = Array.isArray(reviewMap[gameId]) ? reviewMap[gameId] : [];
  reviewMap[gameId] = [nextReview, ...current].slice(0, 24);
  saveJson("playverse:reviews", reviewMap);
  return nextReview;
}

export function getGameRatingSummary(gameId) {
  const reviews = getGameReviews(gameId);
  if (reviews.length === 0) {
    return { average: 0, count: 0 };
  }
  const total = reviews.reduce((sum, review) => sum + (review.rating || 0), 0);
  return {
    average: Math.round((total / reviews.length) * 10) / 10,
    count: reviews.length
  };
}

export function getAllReviews() {
  return Object.entries(getReviewsMap())
    .flatMap(([gameId, reviews]) => (Array.isArray(reviews) ? reviews.map((review) => ({ ...review, gameId })) : []))
    .sort((left, right) => (right.createdAt || 0) - (left.createdAt || 0));
}

export function getChallengeStreak() {
  const history = getChallengeHistory();
  let streak = 0;
  const cursor = new Date();
  while (true) {
    const key = `${cursor.getFullYear()}-${String(cursor.getMonth() + 1).padStart(2, "0")}-${String(cursor.getDate()).padStart(2, "0")}`;
    if (!history[key]) {
      break;
    }
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

