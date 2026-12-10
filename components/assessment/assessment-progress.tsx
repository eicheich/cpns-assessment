interface AssessmentProgressProps {
  currentStep: number;
  totalSteps: number;
  stepTitle: string;
}

export function AssessmentProgress({
  currentStep,
  totalSteps,
  stepTitle,
}: AssessmentProgressProps) {
  const percentage = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="mb-6">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold">
        <span className="text-[#2563EB]">
          Langkah {currentStep} dari {totalSteps}
        </span>
        <span className="text-[#64748B]">{stepTitle}</span>
      </div>
      <div
        role="progressbar"
        aria-valuenow={currentStep}
        aria-valuemin={1}
        aria-valuemax={totalSteps}
        aria-label={`Progres asesmen: langkah ${currentStep} dari ${totalSteps}`}
        className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#E2E8F0]"
      >
        <div
          className="h-full rounded-full bg-[#2563EB] transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
