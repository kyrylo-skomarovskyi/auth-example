import { type ComponentProps, forwardRef, type ReactNode, useId } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export interface TextFieldProps extends Omit<ComponentProps<typeof Input>, 'id'> {
  label?: ReactNode
  error?: ReactNode
}

const TextField = forwardRef<HTMLInputElement, TextFieldProps>(({ label, error, ...props }, ref) => {
    const inputId = useId()

    return (
      <div className="space-y-2">
        {label && <Label htmlFor={inputId}>{label}</Label>}

        <Input
          {...props}
          ref={ref}
          id={inputId}
          placeholder="Email"
          type="email"
          isValid={!error}
        />

        {error && (
          <p className="mt-2 text-xs text-destructive" role="alert" aria-live="polite">
            {error}
          </p>
        )}
      </div>
    )
  }
)

TextField.displayName = 'TextField'

export default TextField
