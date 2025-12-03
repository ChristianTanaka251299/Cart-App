export const IMAGE_VALIDATION = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_TYPES: [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/gif",
    "image/webp",
  ] as const,
} as const;

export type AllowedImageType = (typeof IMAGE_VALIDATION.ALLOWED_TYPES)[number];
