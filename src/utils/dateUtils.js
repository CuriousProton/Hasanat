export const formatDate = (dateString) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const isToday = (dateString) => {
  const date = new Date(dateString);
  const today = new Date();
  return date.toDateString() === today.toDateString();
};

export const isWithinDays = (dateString, days) => {
  const date = new Date(dateString);
  const threshold = new Date();
  threshold.setDate(threshold.getDate() - days);
  return date >= threshold;
};

export const isWithinMonth = (dateString) => {
  const date = new Date(dateString);
  const monthAgo = new Date();
  monthAgo.setMonth(monthAgo.getMonth() - 1);
  return date >= monthAgo;
};
