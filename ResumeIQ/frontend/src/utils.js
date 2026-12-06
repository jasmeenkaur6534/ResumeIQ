export const MAX_FILE_SIZE = 5 * 1024 * 1024;

export function validatePdf(file) {
  if (!file) return "Choose a PDF file.";
  if (!file.name.toLowerCase().endsWith(".pdf")) return "Only PDF files are supported.";
  if (file.size > MAX_FILE_SIZE) return "The file is larger than 5 MB.";
  return "";
}

export function formatDate(sqlDate) {

  const d = new Date(sqlDate.replace(" ", "T") + "Z");
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(undefined, { day: "numeric", month: "short" });
}
