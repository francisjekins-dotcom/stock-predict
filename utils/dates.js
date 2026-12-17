export function formateDate(date) {
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function getDateNDaysAgo(n) {
  const now = new Date();
  now.setDate(now.getDate() - n);
  return formateDate(now);
}

export const dates = {
  startDate: getDateNDaysAgo(3),
  endDate: getDateNDaysAgo(1),
};
