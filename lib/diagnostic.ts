import type { DiagnosticAnswers, DiagnosticScores } from "@/types";

export interface DiagnosticQuestion {
  id: "twk" | "tiu" | "tkp";
  category: "TWK" | "TIU" | "TKP";
  question: string;
  options: { id: string; label: string }[];
  correctOptionId: string;
  explanation: string;
}

export const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: "twk",
    category: "TWK",
    question:
      "Pasal dalam UUD 1945 yang menegaskan bahwa kedaulatan berada di tangan rakyat dan dilaksanakan menurut Undang-Undang Dasar adalah...",
    options: [
      { id: "a", label: "Pasal 1 Ayat (1)" },
      { id: "b", label: "Pasal 1 Ayat (2)" },
      { id: "c", label: "Pasal 2 Ayat (1)" },
      { id: "d", label: "Pasal 3 Ayat (1)" },
    ],
    correctOptionId: "b",
    explanation:
      "Pasal 1 Ayat (2) UUD 1945 (hasil amandemen) menyatakan bahwa kedaulatan berada di tangan rakyat dan dilaksanakan menurut UUD.",
  },
  {
    id: "tiu",
    category: "TIU",
    question:
      "Perhatikan deret angka berikut: 3, 7, 15, 31, 63, ... Angka berikutnya adalah...",
    options: [
      { id: "a", label: "95" },
      { id: "b", label: "115" },
      { id: "c", label: "127" },
      { id: "d", label: "131" },
    ],
    correctOptionId: "c",
    explanation:
      "Polanya adalah ×2 + 1 (3×2+1=7, 7×2+1=15, ..., 63×2+1=127).",
  },
  {
    id: "tkp",
    category: "TKP",
    question:
      "Saat rekan kerja mengalami kesulitan menyelesaikan laporan mendesak padahal pekerjaanmu sendiri hampir selesai, sikap paling tepat sebagai ASN yang berorientasi pelayanan adalah...",
    options: [
      {
        id: "a",
        label:
          "Menyelesaikan pekerjaan sendiri terlebih dahulu lalu menawarkan bantuan sesuai kapasitas.",
      },
      {
        id: "b",
        label:
          "Membiarkannya karena setiap pegawai memiliki tanggung jawab masing-masing.",
      },
      {
        id: "c",
        label:
          "Langsung mengambil alih seluruh pekerjaannya tanpa menyelesaikan tugas sendiri.",
      },
      {
        id: "d",
        label:
          "Melaporkan keterlambatan rekan tersebut kepada atasan sebelum jam pulang.",
      },
    ],
    correctOptionId: "a",
    explanation:
      "Menuntaskan tanggung jawab pribadi terlebih dahulu lalu membantu rekan menunjukkan kolaborasi yang bertanggung jawab.",
  },
];

export function scoreDiagnostic(
  answers?: DiagnosticAnswers
): DiagnosticScores | null {
  if (!answers) return null;

  const hasAnyAnswer = Boolean(answers.twk || answers.tiu || answers.tkp);
  if (!hasAnyAnswer) return null;

  const twkCorrect =
    answers.twk ===
    DIAGNOSTIC_QUESTIONS.find((q) => q.id === "twk")?.correctOptionId;
  const tiuCorrect =
    answers.tiu ===
    DIAGNOSTIC_QUESTIONS.find((q) => q.id === "tiu")?.correctOptionId;
  const tkpCorrect =
    answers.tkp ===
    DIAGNOSTIC_QUESTIONS.find((q) => q.id === "tkp")?.correctOptionId;

  const totalCorrect =
    (twkCorrect ? 1 : 0) + (tiuCorrect ? 1 : 0) + (tkpCorrect ? 1 : 0);

  return {
    twk_correct: twkCorrect,
    tiu_correct: tiuCorrect,
    tkp_correct: tkpCorrect,
    total_correct: totalCorrect,
    total_questions: DIAGNOSTIC_QUESTIONS.length,
    note: "Sinyal awal dari 3 soal latihan singkat; bukan ukuran kesiapan CPNS secara keseluruhan.",
  };
}
