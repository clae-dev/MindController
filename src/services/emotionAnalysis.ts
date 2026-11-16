import type { EmotionScores, Quote } from "../types/index";

// 감정 키 → 한국어 이름 (감정 분포 차트 등에서 사용)
export const EMOTION_NAMES: Record<string, string> = {
  happy: "행복",
  sad: "슬픔",
  angry: "분노",
  surprised: "놀람",
  neutral: "평온",
  disgusted: "불쾌",
  fearful: "불안",
};

// 주요 감정별 한마디 — 스트레스 수준 풀과 합쳐져 후보로 사용됨
const EMOTION_QUOTES: Record<string, Quote[]> = {
  happy: [
    {
      text: "행복은 향수와 같아서,\n남에게 뿌리면 자신에게도 묻는다.",
      author: "에머슨",
    },
    { text: "기쁨은 나누면 배가 된다.", author: "한국 속담" },
    {
      text: "오늘의 이 웃음,\n내일의 나에게도 빌려주세요.",
      author: "오늘의 마음",
    },
  ],
  sad: [
    { text: "비 온 뒤에 땅이 굳어진다.", author: "한국 속담" },
    { text: "슬픔은 나누면 절반이 된다.", author: "한국 속담" },
    {
      text: "눈물은 마음이 하는 청소예요.\n울어도 괜찮아요.",
      author: "오늘의 마음",
    },
  ],
  angry: [
    {
      text: "화가 날 때는 열을 세라.\n그래도 화가 나면 백을 세라.",
      author: "토머스 제퍼슨",
    },
    {
      text: "분노는 바람과 같아요.\n지나가게 두면 고요가 와요.",
      author: "오늘의 마음",
    },
  ],
  surprised: [
    { text: "경이로움은 지혜의 시작이다.", author: "소크라테스" },
    {
      text: "예상 밖의 일들이\n인생을 재미있게 만들어요.",
      author: "오늘의 마음",
    },
  ],
  neutral: [
    { text: "고요한 물이 깊다.", author: "한국 속담" },
    { text: "만족할 줄 아는 사람이 부자다.", author: "노자" },
    {
      text: "잔잔한 오늘 하루도\n충분히 잘 살아낸 하루예요.",
      author: "오늘의 마음",
    },
  ],
  disgusted: [
    {
      text: "진흙탕을 지나도\n연꽃은 더러워지지 않는다.",
      author: "불교 격언",
    },
    {
      text: "불쾌한 일은 빨리 흘려보내는 게\n이기는 거예요.",
      author: "오늘의 마음",
    },
  ],
  fearful: [
    {
      text: "용기란 두려움이 없는 것이 아니라,\n두려움을 이겨내는 것이다.",
      author: "넬슨 만델라",
    },
    {
      text: "걱정거리의 대부분은\n실제로 일어나지 않는다.",
      author: "어니 젤린스키",
    },
    { text: "두려움은 다가가면 작아져요.", author: "오늘의 마음" },
  ],
};

// 감정별 표정 묘사 — [강함(60+), 보통(30+), 옅음] 3단계
const EXPRESSION_LABELS: Record<string, [string, string, string]> = {
  happy: [
    "환한 미소가 가득한 얼굴",
    "잔잔한 미소가 머무는 얼굴",
    "옅은 미소가 스치는 얼굴",
  ],
  sad: [
    "슬픔이 짙게 배어 있는 표정",
    "어딘가 가라앉은 표정",
    "옅은 그늘이 스치는 표정",
  ],
  angry: ["단단히 굳은 표정", "미간에 힘이 들어간 표정", "살짝 긴장된 미간"],
  surprised: [
    "눈이 동그래진 놀란 표정",
    "살짝 놀란 듯한 표정",
    "호기심이 어린 표정",
  ],
  disgusted: ["잔뜩 찌푸린 표정", "살짝 찌푸린 표정", "미묘하게 일그러진 표정"],
  fearful: [
    "불안이 가득한 표정",
    "긴장이 어린 표정",
    "옅은 긴장이 스치는 표정",
  ],
  neutral: ["고요하고 평온한 얼굴", "차분히 가라앉은 얼굴", "잔잔한 얼굴"],
};

// 스트레스 수준별 응원 문구 · 명언 (한국 명언, 드라마 대사, 속담, 해외 명언 혼합)
const QUOTES: Record<"low" | "medium" | "high", Quote[]> = {
  low: [
    { text: "행복은 습관이다. 그것을 몸에 지니라.", author: "엘버트 허버드" },
    { text: "오늘이라는 날은 두 번 다시 오지 않는다.", author: "단테" },
    { text: "웃음은 마음의 조깅이다.", author: "노먼 커즌스" },
    { text: "작은 것에 감사하는 사람이 큰 행복을 얻는다.", author: "괴테" },
    {
      text: "지금의 평온함을 오래 기억해 두세요.\n당신이 만든 풍경이에요.",
      author: "오늘의 마음",
    },
    {
      text: "행복은 결코 많고 큰 데만 있는 것이 아니다.\n작은 것에도 고마워하고 만족할 줄 안다면\n행복한 사람이다.",
      author: "법정 스님",
    },
    {
      text: "날이 좋아서, 날이 좋지 않아서, 날이 적당해서,\n모든 날이 좋았다.",
      author: "드라마 〈도깨비〉",
    },
    { text: "웃으면 복이 와요.", author: "한국 속담" },
    {
      text: "카르페 디엠, 지금 이 순간을 즐겨라.",
      author: "영화 〈죽은 시인의 사회〉",
    },
    {
      text: "어제보다 오늘 한 번 더 웃었다면,\n그걸로 충분해요.",
      author: "오늘의 마음",
    },
  ],
  medium: [
    { text: "휴식은 게으름이 아니라 회복이다.", author: "존 러벅" },
    {
      text: "천천히 가는 것을 두려워하지 말고,\n멈춰 서는 것을 두려워하라.",
      author: "중국 속담",
    },
    {
      text: "나무는 바람이 불 때\n뿌리를 더 깊이 내린다.",
      author: "작자 미상",
    },
    {
      text: "쉼표는 문장을 망치지 않는다.\n오히려 숨을 고르게 한다.",
      author: "오늘의 마음",
    },
    {
      text: "오늘 하루쯤 천천히 걸어도,\n당신의 길은 사라지지 않아요.",
      author: "오늘의 마음",
    },
    { text: "급할수록 돌아가라.", author: "한국 속담" },
    { text: "우리는 아직 다 미생이다.", author: "드라마 〈미생〉" },
    {
      text: "네가 이루고 싶은 게 있다면,\n체력을 먼저 길러라.",
      author: "드라마 〈미생〉",
    },
    {
      text: "별을 노래하는 마음으로\n모든 죽어가는 것을 사랑해야지.",
      author: "윤동주, 「서시」",
    },
    {
      text: "응원해.\n너의 모든 처음들을.",
      author: "드라마 〈스물다섯 스물하나〉",
    },
    {
      text: "다음에, 다음에가 많아지면\n후회도 그만큼 많아져 부러요.\n저는 무조건 당장 하고 싶은 일을 할 거예요.",
      author: "드라마 〈무인도의 디바〉",
    },
    {
      text: "모든 것에는 틈이 있다.\n빛은 그 틈으로 들어온다.",
      author: "레너드 코헨",
    },
  ],
  high: [
    { text: "이 또한 지나가리라.", author: "페르시아 격언" },
    { text: "가장 어두운 시간은 해 뜨기 직전이다.", author: "토머스 풀러" },
    { text: "밤이 깊을수록 별은 더 밝게 빛난다.", author: "도스토옙스키" },
    {
      text: "멈추지 않는 한,\n얼마나 천천히 가는지는 중요하지 않다.",
      author: "공자",
    },
    {
      text: "오늘 많이 힘들었다는 건,\n그만큼 버텨냈다는 뜻이에요.",
      author: "오늘의 마음",
    },
    {
      text: "아무것도 아니야.\n네가 대수롭지 않게 여기면, 아무것도 아니야.",
      author: "드라마 〈나의 아저씨〉",
    },
    {
      text: "어떻게든 버텨라.\n버틴다는 것은 완생으로 나아간다는 것이니까.",
      author: "드라마 〈미생〉",
    },
    { text: "신에게는 아직\n열두 척의 배가 남아 있습니다.", author: "이순신" },
    { text: "겨울이 오면, 봄이 멀지 않으리.", author: "셸리" },
    {
      text: "간절하게 바라면 언젠가 어떻게든 이뤄진다.\n생각하지 못한 방식으로!",
      author: "드라마 〈무인도의 디바〉",
    },
    {
      text: "포기하면 그 순간이 바로 시합 종료다.",
      author: "만화 〈슬램덩크〉",
    },
    {
      text: "내 가치를 남이 정하게 두지 마.\n내 인생은 이제 시작이니까.",
      author: "드라마 〈이태원 클라쓰〉",
    },
  ],
};

export class EmotionAnalysisService {
  async analyzeEmotionFromText(text: string): Promise<{
    emotion: string;
    keyword: string;
    confidence: number;
  }> {
    if (!text.trim()) {
      return {
        emotion: "neutral",
        keyword: "특별한 감정 없음",
        confidence: 0,
      };
    }

    try {
      // Naver CLOVA API를 사용하거나, 간단한 키워드 기반 분석 사용
      // 실제 구현에서는 Naver API 호출
      return this.analyzeWithKeywords(text);
    } catch (error) {
      console.error("Failed to analyze emotion:", error);
      return {
        emotion: "neutral",
        keyword: "분석 오류",
        confidence: 0,
      };
    }
  }

  private analyzeWithKeywords(text: string): {
    emotion: string;
    keyword: string;
    confidence: number;
  } {
    // 한국어 감정 키워드 사전
    const emotionKeywords = {
      happy: ["행복", "좋다", "즐겁다", "기쁘다", "행운", "축하", "최고"],
      sad: ["슬프다", "우울", "외로움", "낙심", "후회", "안타깝다"],
      angry: ["화난다", "분노", "화", "억울", "짜증", "불쾌"],
      surprised: ["놀라다", "깜짝", "예상외", "충격"],
      fearful: ["두렵다", "무서워", "걱정", "불안", "공포"],
      disgusted: ["혐오", "싫다", "역겨움", "답답"],
    };

    let maxScore = 0;
    let primaryEmotion = "neutral";
    let detectedKeyword = "";

    for (const [emotion, keywords] of Object.entries(emotionKeywords)) {
      for (const keyword of keywords) {
        if (text.includes(keyword)) {
          maxScore++;
          primaryEmotion = emotion;
          detectedKeyword = keyword;
        }
      }
    }

    const confidence = Math.min((maxScore / (text.length / 3)) * 100, 100);

    return {
      emotion: primaryEmotion,
      keyword: detectedKeyword || text.substring(0, 20),
      confidence: maxScore > 0 ? confidence : 0,
    };
  }

  // 표정만으로 스트레스 지수 계산 (음성/텍스트 없이)
  calculateStressFromFace(emotionScores: Partial<EmotionScores>): number {
    const negative =
      (emotionScores.sad || 0) +
      (emotionScores.angry || 0) +
      (emotionScores.disgusted || 0) +
      (emotionScores.fearful || 0) * 0.8;
    const surprised = (emotionScores.surprised || 0) * 0.3;
    const positive = (emotionScores.happy || 0) * 0.5;

    const stress = negative + surprised - positive;
    return Math.min(Math.max(stress, 0), 100);
  }

  // 주요 감정의 강도와 보조 감정을 반영한 표정 묘사
  describeEmotion(
    scores: EmotionScores,
    primaryEmotion: string,
  ): { label: string; detail: string } {
    const score = scores[primaryEmotion as keyof EmotionScores] ?? 0;
    const labels =
      EXPRESSION_LABELS[primaryEmotion] ?? EXPRESSION_LABELS.neutral;
    const label = score >= 60 ? labels[0] : score >= 30 ? labels[1] : labels[2];

    // 두 번째로 강한 감정 (평온 제외)이 충분히 보이면 함께 언급
    const secondary = (Object.entries(scores) as [string, number][])
      .filter(([key]) => key !== primaryEmotion && key !== "neutral")
      .sort((a, b) => b[1] - a[1])[0];

    const detail =
      secondary && secondary[1] >= 15
        ? `${EMOTION_NAMES[secondary[0]]}의 기색도 살짝 함께 보였어요`
        : "5초 동안 가장 또렷하게 읽힌 표정이에요";

    return { label, detail };
  }

  calculateStressFromAnalysis(
    emotionScores: Record<string, number>,
    voiceTone: Record<string, number>,
    textSentiment: { emotion: string; confidence: number },
  ): number {
    // 여러 지표로 스트레스 지수 계산
    const emotionStress = this.getEmotionStress(emotionScores);
    const voiceStress = voiceTone.stressLevel || 0;
    const sentimentStress = this.getSentimentStress(textSentiment);

    // 가중치 적용
    const totalStress =
      emotionStress * 0.3 + voiceStress * 0.4 + sentimentStress * 0.3;
    return Math.min(Math.max(totalStress, 0), 100);
  }

  private getEmotionStress(scores: Record<string, number>): number {
    const stressEmotions = ["sad", "angry", "fearful", "disgusted"];
    let totalStress = 0;

    for (const emotion of stressEmotions) {
      totalStress += scores[emotion] || 0;
    }

    return Math.min(totalStress / stressEmotions.length, 100);
  }

  private getSentimentStress(sentiment: {
    emotion: string;
    confidence: number;
  }): number {
    const negativeEmotions = ["sad", "angry", "fearful", "disgusted"];
    const isNegative = negativeEmotions.includes(sentiment.emotion);

    return isNegative ? sentiment.confidence : 0;
  }

  // 스트레스 수준 풀 + 주요 감정 풀을 합쳐 랜덤 선택, 직전 문구는 반복 제외
  getQuote(level: "low" | "medium" | "high", primaryEmotion?: string): Quote {
    const pool = [
      ...QUOTES[level],
      ...(EMOTION_QUOTES[primaryEmotion ?? ""] ?? []),
    ];

    let lastText: string | null = null;
    try {
      lastText = localStorage.getItem("mc-last-quote-v1");
    } catch {
      // localStorage 불가 환경 — 반복 제외 없이 동작
    }

    const candidates = pool.filter((q) => q.text !== lastText);
    const picked = (candidates.length > 0 ? candidates : pool)[
      Math.floor(
        Math.random() *
          (candidates.length > 0 ? candidates.length : pool.length),
      )
    ];

    try {
      localStorage.setItem("mc-last-quote-v1", picked.text);
    } catch {
      // 저장 실패는 무시
    }
    return picked;
  }

  // 문장 사이 줄바꿈(\n)은 결과 화면에서 white-space: pre-line으로 표시됨
  getRecommendation(stressIndex: number, _emotion: string): string {
    if (stressIndex < 33) {
      return "현재 상태가 양호합니다.\n긍정적인 마음으로 하루를 보내세요! 😊";
    } else if (stressIndex < 66) {
      return "약간의 스트레스가 있습니다.\n깊은 숨을 쉬고 휴식을 취해보세요. 🧘‍♀️";
    } else {
      return "높은 스트레스 상태입니다.\n전문가의 도움을 고려해보세요. 💬";
    }
  }
}

export const emotionAnalysisService = new EmotionAnalysisService();
