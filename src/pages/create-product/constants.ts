import type { FormValues } from "./types";

export const INITIAL_VALUES: FormValues = {
  title: "",
  price: "",
  description: "",
  image: "",
  category: "",
};

export const INITIAL_TOUCHED: Record<keyof FormValues, boolean> = {
  title: false,
  price: false,
  description: false,
  image: false,
  category: false,
};
