const avatarColors = [
  "#E91E63",
  "#9C27B0",
  "#2196F3",
  "#FF9800",
  "#4CAF50",
  "#F44336",
  "#00BCD4",
  "#FFC107",
];

export const getInitials = (name = "") => {
  if (!name) return "??";

  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();

  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export const getAvatarColor = (index = 0) => {
  return avatarColors[index % avatarColors.length];
};
