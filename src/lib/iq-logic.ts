export type IQRangeResult = {
    scoreRange: string;
    iqRange: string;
    label: string;
    description: string;
    color: string;
};

export const IQ_LEVELS: IQRangeResult[] = [
    {
        scoreRange: "0-5",
        iqRange: "<85",
        label: "Below Average",
        description: "Your results suggest a focus on practical skills and foundational reasoning. Everyone has unique cognitive strengths that this test may not fully capture.",
        color: "from-slate-400 to-slate-600",
    },
    {
        scoreRange: "6-10",
        iqRange: "85-95",
        label: "Lower Average",
        description: "You have a solid foundation in basic logic and pattern recognition. With continued practice, these cognitive pathways can be strengthened.",
        color: "from-blue-400 to-blue-600",
    },
    {
        scoreRange: "11-15",
        iqRange: "100-110",
        label: "Average",
        description: "Your performance is right in line with the general population. You demonstrate sound reasoning and reliable problem-solving abilities.",
        color: "from-emerald-400 to-emerald-600",
    },
    {
        scoreRange: "16-20",
        iqRange: "115-125",
        label: "Above Average",
        description: "Strong performance! You show high-level analytical thinking and the ability to process complex information quickly.",
        color: "from-purple-400 to-purple-600",
    },
    {
        scoreRange: "21-25",
        iqRange: "130+",
        label: "Superior",
        description: "Exceptional results! Your ability to identify intricate patterns and solve complex logical problems is in the top tier of cognitive performance.",
        color: "from-amber-400 to-amber-600",
    },
];

export function getIQResult(score: number): IQRangeResult {
    if (score <= 5) return IQ_LEVELS[0];
    if (score <= 10) return IQ_LEVELS[1];
    if (score <= 15) return IQ_LEVELS[2];
    if (score <= 20) return IQ_LEVELS[3];
    return IQ_LEVELS[4];
}
