export type FormValues = {
  title: string;
  price: string;
  description: string;
  image: string;
  category: string;
};

export type FormErrors = Partial<Record<keyof FormValues, string>>;
