export const getRelativeDueDateLabel = (dueDateString: string) => {
  const now = new Date();
  const dueDate = new Date(dueDateString);

  // Reset time to midnight for comparison
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );
  const startOfDueDate = new Date(
    dueDate.getFullYear(),
    dueDate.getMonth(),
    dueDate.getDate()
  );

  const diffTime = startOfDueDate.getTime() - startOfToday.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Due Today";
  if (diffDays === 1) return "Due Tomorrow";
  if (diffDays < 0)
    return `Overdue by ${Math.abs(diffDays)} day${
      Math.abs(diffDays) > 1 ? "s" : ""
    }`;
  if (diffDays <= 7) return `Due in ${diffDays} day${diffDays > 1 ? "s" : ""}`;
  return `Due ${dueDate.toDateString()}`;
};
