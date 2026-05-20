import { ChevronRight, User } from "lucide-react"

type Props = {
  pax: number
  description: string
  onClick: () => void
}

export default function PaxCard({
  pax,
  description,
  onClick,
}: Props) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-[var(--color-primary)]/10 rounded-2xl p-5 flex items-center justify-between hover:scale-[1.02] transition-all"
    >
      <div className="flex items-center">
        <div className="flex gap-2">
          {Array.from({ length: pax }).map((_, index) => (
            <div
              key={index}
              className="w-10 h-10 rounded-full bg-[var(--color-primary)] flex items-center justify-center "
            >
              <User className="w-4 h-4 text-[var(--color-secondary)]" />
            </div>
          ))}
        </div>

        <div className="ml-4 text-left">
          <h3 className="text-xl font-semibold text-[#0D4D43]">
            {pax} Pax
          </h3>

          <p className="text-sm text-gray-500">
            {description}
          </p>
        </div>
      </div>

      <ChevronRight className="text-[#0D4D43]" />
    </button>
  )
}