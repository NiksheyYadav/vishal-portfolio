export const RESUME_EVENT = "resume:open";

/** Opens the resume preview sheet (mounted once by ResumeHost). */
export function openResume() {
  window.dispatchEvent(new Event(RESUME_EVENT));
}
