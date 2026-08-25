// Small, dependency-free validation + formatting helpers shared by the form.

const NAME_PATTERN = /^[A-Za-z][A-Za-z\s.'-]{1,49}$/;
const NIC_PATTERN = /^\d{5}-\d{7}-\d{1}$/;

/** Formats raw digits into the XXXXX-XXXXXXX-X NIC pattern as the user types. */
export function formatNic(rawValue) {
  const digits = rawValue.replace(/\D/g, "").slice(0, 13);
  const part1 = digits.slice(0, 5);
  const part2 = digits.slice(5, 12);
  const part3 = digits.slice(12, 13);

  return [part1, part2, part3].filter(Boolean).join("-");
}

/** Keeps only digits, capped at 3 characters (age never exceeds 3 digits). */
export function formatAge(rawValue) {
  return rawValue.replace(/\D/g, "").slice(0, 3);
}

export function validateName(value) {
  if (!value.trim()) return "Full name is required.";
  if (!NAME_PATTERN.test(value.trim()))
    return "Enter a valid name (letters only, 2-50 characters).";
  return "";
}

export function validateAge(value) {
  if (!value) return "Age is required.";
  const age = Number(value);
  if (!Number.isInteger(age) || age < 1 || age > 120)
    return "Enter a valid age between 1 and 120.";
  return "";
}

export function validateNic(value) {
  if (!value) return "NIC number is required.";
  if (!NIC_PATTERN.test(value))
    return "NIC must follow the format 12345-1234567-1.";
  return "";
}

export function getInitials(name) {
  const trimmed = name.trim();
  if (!trimmed) return "--";

  const parts = trimmed.split(/\s+/).filter(Boolean);
  const initials = parts.slice(0, 2).map((part) => part[0]?.toUpperCase() ?? "");
  return initials.join("") || "--";
}
