import { ChevronRight, User } from "lucide-react"

type Props = {
  pax: number
  description: string
  onClick: () => void
}

export default function PaxCard({ pax, description, onClick }: Props) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-(--color-primary)/10 rounded-2xl p-4 sm:p-5 flex items-center justify-between active:scale-[0.98] transition-all duration-150"
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="flex gap-1.5 sm:gap-2 shrink-0">
          {Array.from({ length: pax }).map((_, index) => (
            <div
              key={index}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-(--color-primary) flex items-center justify-center"
            >
              <User className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-(--color-secondary)" />
            </div>
          ))}
        </div>
        <div className="text-left">
          <h3 className="text-lg sm:text-xl font-semibold text-[#0D4D43]">
            {pax} Pax
          </h3>
          <p className="text-xs sm:text-sm text-gray-500">
            {description}
          </p>
        </div>
      </div>
      <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#0D4D43] shrink-0" />
    </button>
  )
}