"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { teacherSchema, TEACHER_STEP_KEYS, type TeacherFormValues } from "../schemas/teacher.schema";
import { createTeacher } from "../services/teacher.service";

export const useTeacherRegistration = () => {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const searchParams = useSearchParams();
  const vacancyId = searchParams.get("job") ?? searchParams.get("vacancy") ?? "";

  const form = useForm<TeacherFormValues>({
    resolver: zodResolver(teacherSchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      subjects: [],
      educationStage: "",
      city: "",
      district: "",
      yearsExperience: "",
      availability: "",
      salaryMin: "",
      salaryMax: "",
      notes: "",
      vacancyId,
    } as Partial<TeacherFormValues>,
  });

  const mutation = useMutation({
    mutationFn: createTeacher,
    onSuccess: () => setDone(true),
  });

  const next = async () => {
    const keys = TEACHER_STEP_KEYS[step];
    if (keys && keys.length > 0) {
      const isValid = await form.trigger(keys as any);
      if (!isValid) {
        const firstInvalid = (keys as string[]).find((key) => form.formState.errors[key as keyof TeacherFormValues]);
        if (firstInvalid) {
          const el = document.getElementById(`teacher-${firstInvalid}`);
          if (el) {
            const top = el.getBoundingClientRect().top + window.scrollY - 88;
            window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
            if (el instanceof HTMLElement) el.focus();
          }
        }
        return;
      }
    }
    if (step < TEACHER_STEP_KEYS.length - 1) {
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
