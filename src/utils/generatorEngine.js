export const hudDatabase = {
  startup: ['Radar Scan', 'Energy Pulse', 'System Boot', 'Hologram Grid', 'Biometric Scan'],
  measurement: ['Boundary Scan', 'Area Calculation', 'Dimension Arrow', 'GPS Coordinate', 'Compass Direction'],
  utility: ['School Distance', 'Hospital Distance', 'Market Distance', 'Main Road Distance', 'Park Distance'],
  investment: ['Population Density', 'Infrastructure Growth', 'Price Trend', 'Liquidity Score', 'Investment Rating'],
  simulation: ['House Simulation', 'Villa Simulation', 'Building Simulation', 'Cafe Simulation', 'Apartment Simulation'],
  ai: ['AI Score', 'Smart Recommendation', 'Future Projection', 'Best Usage Suggestion', 'Development Potential']
};

export const dialogLibrary = {
  activation: [
    'AI, quét toàn bộ tài sản này.',
    'AI, phân tích bất động sản này.',
    'Kiểm tra giúp tôi tiềm năng của lô đất này.',
    'Cho tôi xem dữ liệu của tài sản này.'
  ],
  curiosity: [
    'Khoan lướt...',
    'Điều này khá thú vị.',
    'Bạn sẽ bất ngờ với kết quả này.',
    'Đây có thể là cơ hội đáng chú ý.'
  ],
  conclusion: [
    'Điều tôi thích nhất là...',
    'Điểm đáng giá nằm ở đây.',
    'Đây mới là phần hấp dẫn nhất.'
  ]
};

export const getRandom = (arr, count = 1) => {
  const shuffled = [...arr].sort(() => 0.5 - Math.random());
  return count === 1 ? shuffled[0] : shuffled.slice(0, count);
};

export const generateScript = (inputData) => {
  const { duration } = inputData;
  const sections = [];

  if (duration === '10s') {
    sections.push({
      id: 1,
      title: 'SECTION 1 (0-10s)',
      timeline: [
        {
          time: '0-3s',
          pos: 'Trung tâm khung hình',
          action: 'MC chạm vào khoảng không kích hoạt AI',
          dialog: getRandom(dialogLibrary.activation),
          hud: getRandom(hudDatabase.startup, 2).join(', ')
        },
        {
          time: '3-6s',
          pos: 'Góc phải, nhìn lên',
          action: 'MC chỉ tay vào thông số trên bản đồ Hologram',
          dialog: 'Hệ thống đang hiển thị thông số chi tiết...',
          hud: getRandom(hudDatabase.measurement, 2).join(', ')
        },
        {
          time: '6-10s',
          pos: 'Tiến lại gần camera',
          action: 'MC tương tác với báo cáo AI',
          dialog: getRandom(dialogLibrary.conclusion),
          hud: getRandom(hudDatabase.ai, 2).join(', ')
        }
      ],
      prompt: generatePrompt(inputData, 1)
    });
  } else if (duration === '20s') {
    sections.push({
      id: 1,
      title: 'SECTION 1 (0-10s)',
      timeline: [
        {
          time: '0-3s',
          pos: 'Trung tâm khung hình',
          action: 'MC chạm tay kích hoạt hệ thống HUD',
          dialog: getRandom(dialogLibrary.activation),
          hud: getRandom(hudDatabase.startup, 2).join(', ')
        },
        {
          time: '3-6s',
          pos: 'Bước sang trái',
          action: 'MC xem lướt các kích thước đo đạc',
          dialog: 'Hệ thống đang quét toàn bộ khuôn viên...',
          hud: getRandom(hudDatabase.measurement, 2).join(', ')
        },
        {
          time: '6-10s',
          pos: 'Đứng im, phóng to bản đồ',
          action: 'MC gạt tay mở rộng tiện ích xung quanh',
          dialog: getRandom(dialogLibrary.curiosity),
          hud: getRandom(hudDatabase.utility, 2).join(', ')
        }
      ],
      prompt: generatePrompt(inputData, 1)
    });

    sections.push({
      id: 2,
      title: 'SECTION 2 (10-20s)',
      timeline: [
        {
          time: '10-13s',
          pos: 'Di chuyển sang phải',
          action: 'MC phân tích biểu đồ đầu tư',
          dialog: 'Nhìn vào chỉ số đầu tư này xem...',
          hud: getRandom(hudDatabase.investment, 2).join(', ')
        },
        {
          time: '13-16s',
          pos: 'Trung tâm',
          action: 'MC yêu cầu AI mô phỏng kiến trúc',
          dialog: 'AI, hãy mô phỏng thiết kế tương lai.',
          hud: getRandom(hudDatabase.simulation, 2).join(', ')
        },
        {
          time: '16-20s',
          pos: 'Cận cảnh MC',
          action: 'MC tổng kết dựa trên đánh giá AI',
          dialog: getRandom(dialogLibrary.conclusion),
          hud: getRandom(hudDatabase.ai, 2).join(', ')
        }
      ],
      prompt: generatePrompt(inputData, 2)
    });
  }
  return sections;
};

export const generatePrompt = (inputData, sectionNum) => {
  const { propertyType, title, videoStyle } = inputData;
  const styleString = Array.isArray(videoStyle) ? videoStyle.join(', ') : videoStyle;
  
  return `PROMPT OMNI #${sectionNum}
Setting: Professional real estate environment, hyper-realistic, 8k resolution, cinematic lighting.
Context: MC reviewing a ${propertyType} property titled "${title}".
Style: ${styleString}, Iron Man Jarvis style HUD, glowing neon interfaces, cyberpunk aesthetics.
Camera: Dynamic panning, floating camera movements, tracking MC actions smoothly.
Action: MC interacting with floating 3D holographic screens, swiping and pointing at data points.
Effects: Volumetric lighting, glassmorphism UI panels, glowing data streams.
Focus: Sharp focus on MC and HUD elements, beautifully blurred background.`;
};
