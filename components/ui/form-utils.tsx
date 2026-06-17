import { useFormStatus } from "react-dom"
import { Button } from "@/components/ui/button"

export function SubmitButton({
  children,
  loadingText = "Cargando...",
  className,
}: {
  children: React.ReactNode
  loadingText?: string
  className?: string
}) {
  const { pending } = useFormStatus()

  return (
    <Button type="submit" disabled={pending} className={className}>
      {pending ? loadingText : children}
    </Button>
  )
}

export function FormError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="text-sm font-medium text-red-500">{message}</p>
}
