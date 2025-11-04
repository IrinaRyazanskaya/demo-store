import {
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Link, useNavigate } from "react-router-dom";

import type { FormValues } from "./types";
import { INITIAL_TOUCHED, INITIAL_VALUES } from "./constants";
import { validate } from "./validation";
import { useDispatch, useSelector } from "../../store";
import {
  createProduct,
  resetCreateState,
  selectCreateError,
  selectCreateStatus,
} from "../../store/slices/products";

import "./create-product.css";

function createInitialValues(): FormValues {
  return { ...INITIAL_VALUES };
}

function createInitialTouched(): Record<keyof FormValues, boolean> {
  return { ...INITIAL_TOUCHED };
}

export function CreateProductPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [values, setValues] = useState<FormValues>(createInitialValues);
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>(createInitialTouched);

  const createStatus = useSelector(selectCreateStatus);
  const createError = useSelector(selectCreateError);

  const errors = useMemo(() => validate(values), [values]);
  const isSubmitting = createStatus === "pending";

  useEffect(() => {
    dispatch(resetCreateState());
    return () => {
      dispatch(resetCreateState());
    };
  }, [dispatch]);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    const field = name as keyof FormValues;
    setValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleBlur = (event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name } = event.target;
    const field = name as keyof FormValues;
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  };

  const markAllAsTouched = () => {
    setTouched({
      title: true,
      price: true,
      description: true,
      image: true,
      category: true,
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    markAllAsTouched();

    const currentErrors = validate(values);
    if (Object.keys(currentErrors).length > 0) {
      return;
    }

    const preparedPrice = Number.parseFloat(values.price.replace(",", "."));
    const payload = {
      title: values.title.trim(),
      price: preparedPrice,
      description: values.description.trim(),
      image: values.image.trim(),
      category: values.category.trim(),
    };

    try {
      const createdProduct = await dispatch(createProduct(payload)).unwrap();
      setValues(createInitialValues());
      setTouched(createInitialTouched());
      navigate(`/product/${createdProduct.id}`);
    } catch {
      // Ошибку показываем из store.
    }
  };

  const getFieldError = (field: keyof FormValues) => {
    if (!touched[field]) {
      return null;
    }
    return errors[field] ?? null;
  };

  return (
    <main className="create-product">
      <Link to="/products" className="create-product__back">
        ← Вернуться к списку
      </Link>

      <section className="create-product__card">
        <header className="create-product__header">
          <h1 className="create-product__title">Создание продукта</h1>
          <p className="create-product__subtitle">
            Заполните обязательные поля, чтобы добавить новый продукт в каталог.
          </p>
        </header>

        <form className="create-product__form" onSubmit={handleSubmit} noValidate>
          <div className="create-product__field">
            <label className="create-product__label" htmlFor="title">
              Название
            </label>
            <input
              id="title"
              name="title"
              type="text"
              className="create-product__input"
              placeholder="Например, Summer Hoodie"
              value={values.title}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              required
              minLength={3}
            />
            {getFieldError("title") && (
              <span className="create-product__error">
                {getFieldError("title")}
              </span>
            )}
          </div>

          <div className="create-product__field">
            <label className="create-product__label" htmlFor="price">
              Стоимость (USD)
            </label>
            <input
              id="price"
              name="price"
              type="text"
              inputMode="numeric"
              className="create-product__input"
              placeholder="Например, 49.99"
              value={values.price}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              required
            />
            {getFieldError("price") && (
              <span className="create-product__error">
                {getFieldError("price")}
              </span>
            )}
          </div>

          <div className="create-product__field">
            <label className="create-product__label" htmlFor="category">
              Категория
            </label>
            <input
              id="category"
              name="category"
              type="text"
              className="create-product__input"
              placeholder="Например, men's clothing"
              value={values.category}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              required
              minLength={2}
            />
            {getFieldError("category") && (
              <span className="create-product__error">
                {getFieldError("category")}
              </span>
            )}
          </div>

          <div className="create-product__field">
            <label className="create-product__label" htmlFor="image">
              Изображение (URL)
            </label>
            <input
              id="image"
              name="image"
              type="url"
              className="create-product__input"
              placeholder="https://example.com/image.jpg"
              value={values.image}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              required
            />
            {getFieldError("image") && (
              <span className="create-product__error">
                {getFieldError("image")}
              </span>
            )}
          </div>

          <div className="create-product__field">
            <label className="create-product__label" htmlFor="description">
              Описание
            </label>
            <textarea
              id="description"
              name="description"
              className="create-product__textarea"
              placeholder="Кратко расскажите о характеристиках и преимуществах товара."
              value={values.description}
              onChange={handleChange}
              onBlur={handleBlur}
              disabled={isSubmitting}
              required
              minLength={10}
              rows={4}
            />
            {getFieldError("description") && (
              <span className="create-product__error">
                {getFieldError("description")}
              </span>
            )}
          </div>

          {createStatus === "failed" && (
            <p className="create-product__alert">
              {createError ?? "Не удалось создать продукт. Попробуйте снова."}
            </p>
          )}

          <button type="submit" className="create-product__submit" disabled={isSubmitting}>
            {isSubmitting ? "Сохраняем…" : "Создать продукт"}
          </button>
        </form>
      </section>
    </main>
  );
}
