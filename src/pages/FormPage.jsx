import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UserCard from "../components/UserCard";
import {
  AlertIcon,
  ArrowRightIcon,
  CalendarIcon,
  IdIcon,
  ShieldCheckIcon,
  SparkleIcon,
  UserIcon,
} from "../components/Icons";
import {
  formatAge,
  formatNic,
  validateAge,
  validateName,
  validateNic,
} from "../lib/validators";

const FIELD_CONFIG = {
  name: { label: "Full name", placeholder: "e.g. Ayesha Khan", icon: UserIcon, validate: validateName },
  age: { label: "Age", placeholder: "e.g. 27", icon: CalendarIcon, validate: validateAge },
  nic: { label: "NIC number", placeholder: "12345-1234567-1", icon: IdIcon, validate: validateNic },
};

function FormPage({ setUser }) {
  const [values, setValues] = useState({ name: "", age: "", nic: "" });
  const [errors, setErrors] = useState({ name: "", age: "", nic: "" });
  const [touched, setTouched] = useState({ name: false, age: false, nic: false });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  const updateField = (field, rawValue, formatter) => {
    const nextValue = formatter ? formatter(rawValue) : rawValue;
    setValues((prev) => ({ ...prev, [field]: nextValue }));

    if (touched[field]) {
      setErrors((prev) => ({ ...prev, [field]: FIELD_CONFIG[field].validate(nextValue) }));
    }
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({ ...prev, [field]: FIELD_CONFIG[field].validate(values[field]) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = {
      name: validateName(values.name),
      age: validateAge(values.age),
      nic: validateNic(values.nic),
    };

    setErrors(nextErrors);
    setTouched({ name: true, age: true, nic: true });

    const hasErrors = Object.values(nextErrors).some(Boolean);
    if (hasErrors) return;

    setIsSubmitting(true);
    window.setTimeout(() => {
      setUser({ ...values });
      navigate("/card");
    }, 450);
  };

  return (
    <div className="bg-grid flex min-h-screen items-center justify-center px-4 py-10 sm:px-6">
      <div className="animate-fade-up grid w-full max-w-5xl overflow-hidden rounded-3xl border border-border bg-surface shadow-panel md:grid-cols-2">
        {/* Left / brand panel */}
        <div className="relative order-2 flex flex-col justify-between gap-8 bg-gradient-to-br from-primary-dark via-primary to-primary-dark px-6 py-8 text-white sm:px-8 sm:py-10 md:order-1">
          <div>
            <div className="flex items-center gap-2 text-accent">
              <ShieldCheckIcon className="h-5 w-5" />
              <span className="font-display text-sm font-semibold tracking-wide">IDForm</span>
            </div>

            <h1 className="mt-6 font-display text-2xl font-semibold leading-tight sm:text-3xl">
              Fill in your details to generate a digital profile card.
            </h1>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/70">
              Your card updates live as you type, so you can check everything looks right before you continue.
            </p>
          </div>

          <UserCard variant="preview" name={values.name} age={values.age} nic={values.nic} />

          <ul className="space-y-2.5 text-sm text-white/75">
            {[
              "Fields are checked as you type",
              "NIC number is formatted automatically",
              "Nothing you enter leaves your browser",
            ].map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <SparkleIcon className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Right / form panel */}
        <div className="order-1 px-6 py-8 sm:px-10 sm:py-10 md:order-2">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">User form</p>
          <h2 className="mt-2 font-display text-2xl font-semibold text-ink sm:text-[28px]">
            Enter your information
          </h2>
          <p className="mt-2 text-sm text-ink-soft">
            All fields are required. We validate as you go so you can fix mistakes early.
          </p>

          <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
            {Object.entries(FIELD_CONFIG).map(([field, config]) => {
              const Icon = config.icon;
              const hasError = Boolean(touched[field] && errors[field]);
              const formatter = field === "age" ? formatAge : field === "nic" ? formatNic : undefined;

              return (
                <div key={field}>
                  <label htmlFor={field} className="mb-1.5 block text-sm font-medium text-ink">
                    {config.label}
                  </label>

                  <div className="relative">
                    <Icon
                      className={`pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 ${
                        hasError ? "text-danger" : "text-ink-faint"
                      }`}
                    />
                    <input
                      id={field}
                      name={field}
                      type="text"
                      inputMode={field === "name" ? "text" : "numeric"}
                      autoComplete={field === "name" ? "name" : "off"}
                      value={values[field]}
                      onChange={(e) => updateField(field, e.target.value, formatter)}
                      onBlur={() => handleBlur(field)}
                      placeholder={config.placeholder}
                      aria-invalid={hasError}
                      aria-describedby={hasError ? `${field}-error` : undefined}
                      className={`w-full rounded-xl border bg-white py-3 pl-10.5 pr-3.5 text-[15px] text-ink shadow-sm outline-none transition-all placeholder:text-ink-faint focus:ring-4 ${
                        hasError
                          ? "border-danger/60 focus:border-danger focus:ring-danger-soft"
                          : "border-border focus:border-primary focus:ring-primary-soft"
                      }`}
                    />
                  </div>

                  {hasError && (
                    <p id={`${field}-error`} role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-danger">
                      <AlertIcon className="h-3.5 w-3.5 shrink-0" />
                      {errors[field]}
                    </p>
                  )}
                </div>
              );
            })}

            <button
              type="submit"
              disabled={isSubmitting}
              className="group mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-dark active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                  Generating card…
                </>
              ) : (
                <>
                  Show my digital card
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default FormPage;
