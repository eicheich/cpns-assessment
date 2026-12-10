"use client";

import { useState } from "react";
import type { AssessmentResponse, TryoutPackage } from "@/types";
import { AssessmentForm } from "./assessment/assessment-form";
import { AssessmentResult } from "./assessment/assessment-result";
import { HowItWorks } from "./landing/how-it-works";
import { Pricing } from "./landing/pricing";
import { CheckoutModal } from "./checkout/checkout-modal";

interface LolosAsnExperienceProps {
  packages: TryoutPackage[];
}

export function LolosAsnExperience({ packages }: LolosAsnExperienceProps) {
  const [assessmentResult, setAssessmentResult] =
    useState<AssessmentResponse | null>(null);
  const [selectedPackage, setSelectedPackage] = useState<TryoutPackage | null>(
    null
  );

  function handleAssessmentSuccess(result: AssessmentResponse) {
    setAssessmentResult(result);
  }

  function handleRetake() {
    setAssessmentResult(null);
  }

  return (
    <>
      <section
        id="planner"
        className="border-b border-[#E2E8F0] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#2563EB]">
              AI Study Planner
            </p>
            <h2 className="mt-2 text-[28px] font-bold leading-[1.2] tracking-[-0.02em] text-[#0F172A] sm:text-[36px]">
              Bingung harus mulai dari mana?
            </h2>
            <p className="mt-3 text-base text-[#64748B]">
              Jawab beberapa pertanyaan singkat dan dapatkan rekomendasi
              persiapan yang sesuai dengan kebutuhanmu.
            </p>
          </div>

          <div className="mt-8">
            {assessmentResult ? (
              <AssessmentResult
                result={assessmentResult}
                onSelectPackage={setSelectedPackage}
                onRetake={handleRetake}
              />
            ) : (
              <AssessmentForm onSuccess={handleAssessmentSuccess} />
            )}
          </div>
        </div>
      </section>

      <HowItWorks />

      <Pricing
        packages={packages}
        recommendedPackageId={assessmentResult?.recommended_package?.id ?? null}
        recommendationReason={
          assessmentResult?.recommendation_reason ?? null
        }
        onSelectPackage={setSelectedPackage}
      />

      <CheckoutModal
        key={selectedPackage?.id ?? "closed"}
        selectedPackage={selectedPackage}
        assessmentId={assessmentResult?.assessment_id ?? null}
        onClose={() => setSelectedPackage(null)}
      />
    </>
  );
}
