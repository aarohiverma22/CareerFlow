import { useState } from "react";
import type { InputHTMLAttributes, ChangeEvent } from "react";
import { Eye, EyeOff } from "lucide-react";
import { INPUT_REGEX } from "../../utils/constants/InputRegex";

type ValidationType = "alpha" | "numeric" | "alphanumeric";
type TrimType = "trim" | "trim-start" | "trim-end";

interface InputProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  label?: string;
  width?: string;
  required?: boolean;
  validation?: ValidationType;
  trim?: TrimType;
  containerClassName?: string;
  labelClassName?: string;
  inputClassName?: string;
  error?: string;
}

const Input = ({
  label,
  width = "w-full",
  required = false,
  validation,
  trim,
  containerClassName = "",
  labelClassName = "",
  inputClassName = "",
  onChange,
  ...inputProps
}: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordField = inputProps.type === "password";

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;

    // Character validation
    if (validation === "alpha") {
      value = value.replace(INPUT_REGEX.ALPHA_INPUT, "");
    }

    if (validation === "numeric") {
      value = value.replace(INPUT_REGEX.NUMERIC_INPUT, "");
    }

    if (validation === "alphanumeric") {
      value = value.replace(INPUT_REGEX.ALPHANUMERIC_INPUT, "");
    }

    // Trimming
    if (trim === "trim") {
      value = value.trim();
    }

    if (trim === "trim-start") {
      value = value.trimStart();
    }

    if (trim === "trim-end") {
      value = value.trimEnd();
    }

    // Update input value after processing
    e.target.value = value;

    onChange?.(e);
  };

  return (
    <div className={`${width} ${containerClassName}`}>
      {label && (
        <label
          htmlFor={inputProps.id}
          className={`mb-2 block text-sm font-medium ${labelClassName}`}
        >
          {label}
          {required && <span className="ml-1 text-red-500">*</span>}
        </label>
      )}

      <div className="relative">
        <input
          {...inputProps}
          type={isPasswordField && showPassword ? "text" : inputProps.type}
          required={required}
          onChange={handleChange}
          className={`w-full rounded-lg border border-gray-300 px-4 py-3 outline-none transition focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/20 ${inputClassName}`}
        />

        {isPasswordField && (
          <button
            type="button"
            onClick={() => setShowPassword((previous) => !previous)}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-gray-700"
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
    </div>
  );
};

export default Input;
