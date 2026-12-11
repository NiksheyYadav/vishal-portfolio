"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { RESUME_EVENT } from "@/lib/resume";

// The sheet (and its image) only load the first time someone opens the resume.
const ResumeModal = dynamic(() => import("./ResumeModal"), { ssr: false });

export function ResumeHost({
  pdf,
  preview,
  name,
}: {
  pdf: string;
  preview: string;
  name: string;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setOpen(true);
    window.addEventListener(RESUME_EVENT, on);
    return () => window.removeEventListener(RESUME_EVENT, on);
  }, []);

  return open ? (
    <ResumeModal pdf={pdf} preview={preview} name={name} onClose={() => setOpen(false)} />
  ) : null;
}
