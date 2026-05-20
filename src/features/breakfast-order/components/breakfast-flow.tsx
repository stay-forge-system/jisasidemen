import BreakfastHeader from "./breakfast-header"
import GuestForm from "./guest-form"

export default function BreakfastFlow() {
  return (
    <main className="min-h-screen bg-[#004030] flex flex-col items-center justify-center px-4">
      <BreakfastHeader />

      <div className="mt-10">
        <GuestForm />
      </div>
    </main>
  )
}