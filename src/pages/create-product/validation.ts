import type { FormErrors, FormValues } from "./types";

export function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  const trimmedTitle = values.title.trim();
  if (!trimmedTitle) {
    errors.title = "Введите название продукта.";
  } else if (trimmedTitle.length < 3) {
    errors.title = "Название должно содержать не менее 3 символов.";
  }

  const priceValue = Number.parseFloat(values.price.replace(",", "."));
  if (!values.price.trim()) {
    errors.price = "Укажите стоимость продукта.";
  } else if (!Number.isFinite(priceValue)) {
    errors.price = "Стоимость должна быть числом.";
  } else if (priceValue <= 0) {
    errors.price = "Стоимость должна быть больше нуля.";
  }

  const trimmedDescription = values.description.trim();
  if (!trimmedDescription) {
    errors.description = "Добавьте описание продукта.";
  } else if (trimmedDescription.length < 10) {
    errors.description = "Описание должно содержать не менее 10 символов.";
  }

  const trimmedImage = values.image.trim();
  if (!trimmedImage) {
    errors.image = "Укажите ссылку на изображение.";
  } else {
    try {
      new URL(trimmedImage);
    } catch {
      errors.image = "Введите корректный URL изображения.";
    }
  }

  const trimmedCategory = values.category.trim();
  if (!trimmedCategory) {
    errors.category = "Укажите категорию продукта.";
  }

  return errors;
}
