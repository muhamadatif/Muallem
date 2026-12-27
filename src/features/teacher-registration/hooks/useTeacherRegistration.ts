"use client";

import { useCallback, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { teacherSchema, TEACHER_STEP_KEYS, type TeacherFormValues } from "../schemas/teacher.schema";
import { createTeacher } from "../services/teacher.service";

const STORAGE_KEY = "muallem-teacher-wizard";

type Persisted = { step: number; done: boolean; values: Partial<TeacherFormValues> };

const loadPersisted = (): Persisted | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Persisted;
    if (typeof parsed?.step !== "number" || typeof parsed?.done !== "boolean" || !parsed?.values) return null;
    return parsed;
  } catch {
    return null;
  }
};

const clearPersisted = () => {
  if (typeof window !== "undefined") window.sessionStorage.removeItem(STORAGE_KEY);
};

export const useTeacherRegistration = () => {
  const [persisted] = useState<Persisted | null>(() => loadPersisted());
  const [step, setStep] = useState(() => Math.min(Math.max(0, persisted?.step ?? 0), TEACHER_STEP_KEYS.length - 1));
  const [done, setDone] = useState(() => persisted?.done ?? false);
  const searchParams = useSearchParams();
  const vacancyId = searchParams.get("job") ?? searchParams.get("vacancy") ?? persisted?.values?.vacancyId ?? "";

  const defaultValues: Partial<TeacherFormValues> = {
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
    cvUrl: "",
    ...(persisted?.values ?? {}),
    vacancyId: vacancyId || persisted?.values?.vacancyId || "",
  };

  const form = useForm<TeacherFormValues>({
    resolver: zodResolver(teacherSchema),
    mode: "onTouched",
    defaultValues: defaultValues as Partial<TeacherFormValues>,
  });

  const mutation = useMutation({
    mutationFn: createTeacher,
    onSuccess: () => setDone(true),
  });

  // Persist step, done and form values on every change.
  useEffect(() => {
    const subscription = form.watch((values) => {
      try {
        window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ step, done, values }));
      } catch {
        // ignore
      }
    });
    return () => subscription.unsubscribe();
  }, [form, step, done]);

  // Persist step/done changes even if form values unchanged.
  useEffect(() => {
    try {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ step, done, values: form.getValues() }));
    } catch {
      // ignore
    }
  }, [step, done, form]);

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

  const reset = useCallback(() => {
    clearPersisted();
    setStep(0);
    setDone(false);
    form.reset({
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
      cvUrl: "",
      vacancyId,
    } as Partial<TeacherFormValues>);
  }, [form, vacancyId]);

  return {
    form,
    step,
    next,
    back,
    done,
    isSubmitting: mutation.isPending,
    error: mutation.isError,
    reset,
  };
};