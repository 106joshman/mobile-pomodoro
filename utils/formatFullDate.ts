export const formatFullDate = (date: Date | string) => {
  const d = typeof date === "string" ? new Date(date) : date;

  return new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    // year: "numeric",
  }).format(d);
};
