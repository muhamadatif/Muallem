"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { schoolSchema, SCHOOL_STEP_KEYS, type SchoolFormValues } from "../schemas/school.schema";
import { createSchoolVacancy } from "../services/schoolVacancy.service";

export const useSchoolVacancy = () => {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);

  const form = useForm<SchoolFormValues>({
    resolver: zodResolver(schoolSchema),
    mode: "onTouched",
    defaultValues: {
      applicantType: "institution",
      schoolName: "",
      schoolType: "",
      city: "",
      district: "",
      contactPerson: "",
      phone: "",
      email: "",
      subject: [],
      subjectOther: "",
      educationStage: [],
      location: "",
      description: "",
      requirements: "",
      workingHours: "",
      startDate: "",
      salaryMin: "",
      salaryMax: "",
      notes: "",
    } as Partial<SchoolFormValues>,
  });

  const mutation = useMutation({
    mutationFn: createSchoolVacancy,
    onSuccess: () => setDone(true),
  });

  const next = async () => {
    const keys = SCHOOL_STEP_KEYS[step];
    if (keys && keys.length > 0) {
      const isValid = await form.trigger(keys as any);
      if (!isValid) {
        const firstInvalid = (keys as string[]).find((key) => form.formState.errors[key as keyof SchoolFormValues]);
        if (firstInvalid) {
          const primaryId = `school-${firstInvalid}`;
          const fallbackId = `${primaryId}-input`;
          const el = document.getElementById(primaryId) || document.getElementById(fallbackId);
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 88;
            window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
            if (el instanceof HTMLElement) el.focus();
          }
        }
        return;
      }
    }
    if (step < SCHOOL_STEP_KEYS.length - 1) {
      setStep((s) => s + 1);
    } else {
      mutation.mutate(form.getValues());
    }
  };

  const back = () => setStep((s) => Math.max(0, s - 1));

  return {
    form,
    step,
    next,
    back,
    done,
    isSubmitting: mutation.isPending,
    error: mutation.isError,
  };
};
