import { UtensilsCrossed } from "lucide-react"

export default function BreakfastHeader() {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-16 h-16 rounded-full bg-[var(--color-secondary)]/20 flex items-center justify-center mb-4">
        <UtensilsCrossed className="text-white w-8 h-8" />
      </div>

      <h1 className="text-4xl font-semibold text-[var(--color-secondary)]">
        BREAKFAST
      </h1>

    </div>
  )
}