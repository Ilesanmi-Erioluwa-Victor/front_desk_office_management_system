export const generateBadgeNumber = () => {
  const date = new Date();
  const stamp = `${date.getFullYear()}${String(date.getMonth() + 1).padStart(2, '0')}${String(
    date.getDate()
  ).padStart(2, '0')}`;
  return `FD-${stamp}-${Math.floor(1000 + Math.random() * 9000)}`;
};
