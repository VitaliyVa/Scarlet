import { cn } from '@/shared/lib/utils'
import InputMask from '@mona-health/react-input-mask'
import { useField } from 'formik'
import * as React from 'react'

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'disabled' | 'required'> {
  placeholder?: string
  isRequired?: boolean
  readOnly?: boolean
  isDisabled?: boolean
  error?: boolean // для не-Formik режиму
  mask?: string
  maskPlaceholder?: string | null
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = 'text',
      isRequired = false,
      isDisabled = false,
      error: errorProp = false,
      name,
      placeholder,
      readOnly = false,
      mask,
      maskPlaceholder = null,
      ...props
    },
    ref
  ) => {
    // Якщо є name — Formik mode
    let field: any = {},
      meta: any = {},
      error = errorProp
    if (name) {
      ;[field, meta] = useField(name)
      error = meta.touched && meta.error
    }
    const [isFocused, setIsFocused] = React.useState(false)
    const isFilled = name
      ? field.value !== undefined && field.value !== ''
      : props.value !== undefined && props.value !== ''
    const borderColor = isDisabled
      ? 'border-solidOutlines'
      : error
        ? 'border-accent'
        : isFocused || isFilled
          ? 'border-textColor'
          : 'border-solidOutlines'
    const textColor = isFocused || isFilled ? 'text-textColor' : 'text-placeholder'
    // Якщо є mask — рендеримо InputMask
    if (mask) {
      return (
        <div className="w-full relative">
          <InputMask
            mask={mask}
            maskPlaceholder={maskPlaceholder}
            type={type}
            ref={ref as any}
            readOnly={readOnly}
            aria-required={isRequired}
            aria-invalid={!!error}
            aria-disabled={isDisabled}
            placeholder={placeholder}
            disabled={isDisabled}
            required={isRequired}
            onFocus={() => setIsFocused(true)}
            onBlur={(e: any) => {
              setIsFocused(false)
              if (field.onBlur) field.onBlur(e)
              if (props.onBlur) props.onBlur(e)
            }}
            className={cn(
              'bg-hoverBg text-textColor rounded-xl w-full px-5 py-2.5 text-[18px] font-normal font-radio-canada border transition-colors outline-none',
              borderColor,
              isDisabled && 'opacity-50 cursor-not-allowed',
              error && 'border-accent',
              className
            )}
            {...(name
              ? {
                  ...field,
                  value: field.value ?? '',
                  onChange: field.onChange,
                }
              : {
                  ...props,
                })}
          />
          <div className="absolute min-h-[22px] mt-1 flex items-center right-3 top-2">
            {error ? (
              <span className="text-accent text-base font-normal font-radio-canada leading-normal tracking-[0.34px] max-720:text-sm">
                {meta && meta.error ? meta.error : 'Wrong Format'}
              </span>
            ) : null}
          </div>
        </div>
      )
    }
    return (
      <div className="w-full relative">
        <input
          type={type}
          ref={ref}
          readOnly={readOnly}
          aria-required={isRequired}
          aria-invalid={!!error}
          aria-disabled={isDisabled}
          placeholder={placeholder}
          disabled={isDisabled}
          required={isRequired}
          onFocus={() => setIsFocused(true)}
          onBlur={(e) => {
            setIsFocused(false)
            if (field.onBlur) field.onBlur(e)
            if (props.onBlur) props.onBlur(e)
          }}
          className={cn(
            'bg-hoverBg text-textColor rounded-xl w-full px-5 py-2.5 text-[18px] font-normal font-radio-canada border transition-colors outline-none max-1440:py-1.5',
            borderColor,
            isDisabled && 'opacity-50 cursor-not-allowed',
            error && 'border-accent',
            className
          )}
          // Formik mode
          {...(name
            ? {
                ...field,
                value: field.value ?? '',
                onChange: field.onChange,
              }
            : {
                ...props,
              })}
        />
        <div className="absolute min-h-[22px] mt-1 flex items-center right-3 top-2">
          {error ? (
            <span className="text-accent text-base font-normal font-radio-canada leading-normal tracking-[0.34px] max-720:text-sm">
              {meta && meta.error ? meta.error : 'Wrong Format'}
            </span>
          ) : null}
        </div>
      </div>
    )
  }
)
Input.displayName = 'Input'

export { Input }
