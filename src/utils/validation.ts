import { z } from "zod";

const nameSchema = z
  .string()
  .min(1, "Name cannot be empty")
  .max(100, "Name cannot exceed 100 characters")
  .trim();

export const validateName = (
  name: any
): { isValid: boolean; isString: boolean } => {
  const isString = typeof name === "string";

  if (!isString) {
    return {
      isValid: false,
      isString: false,
    };
  }
  try {
    nameSchema.parse(name);
    return {
      isValid: true,
      isString: true,
    };
  } catch (err) {
    return {
      isValid: false,
      isString: true,
    };
  }
};
