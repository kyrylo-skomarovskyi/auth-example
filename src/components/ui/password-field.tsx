import { type ComponentProps, forwardRef, type ReactNode, useId, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

export interface PasswordFieldProps extends Omit<ComponentProps<typeof Input>, 'id' | 'type'> {
  label?: ReactNode
  error?: ReactNode
}

const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(({ className, label, error, ...props }, ref) => {
    const inputId = useId()
    const [isVisible, setIsVisible] = useState(false)
    const toggleVisibility = () => setIsVisible((prevState) => !prevState)
    const Icon = isVisible ? EyeOff : Eye

    return (
      <div className="space-y-2">
        {label && <Label htmlFor={inputId}>{label}</Label>}

        <div className="relative">
          <Input
            {...props}
            ref={ref}
            id={inputId}
            className={cn('pe-9', className)}
            type={isVisible ? "text" : "password"}
            isValid={!error}
          />
          <button
            className="absolute inset-y-0 end-0 flex h-full w-9 items-center justify-center rounded-e-lg text-muted-foreground/80 ring-offset-background transition-shadow hover:text-foreground focus-visible:border focus-visible:border-ring focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
            type="button"
            onClick={toggleVisibility}
            aria-label={isVisible ? "Hide password" : "Show password"}
            aria-pressed={isVisible}
            aria-controls="password"
          >
            <Icon size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>

        {error && (
          <p className="mt-2 text-xs text-destructive" role="alert" aria-live="polite">
            {error}
          </p>
        )}
      </div>
    )
  }
)

PasswordField.displayName = 'PasswordField'

export default PasswordField
