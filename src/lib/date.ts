// One date format for news listings and articles: "26 December 2026",
// computed in UTC so a build in any timezone reads the filename's date.
const formatter = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
});

export const formatDate = (date: Date): string => formatter.format(date);

export const isoDate = (date: Date): string => date.toISOString().slice(0, 10);
