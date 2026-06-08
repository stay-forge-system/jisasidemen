import BreakfastHeader from "./breakfast-header"
import GuestForm from "./guest-form"

export default function BreakfastFlow() {
  return (
    <main className="min-h-screen bg-[#004030] flex flex-col items-center justify-start pt-10 sm:justify-center sm:pt-0 px-4 pb-10">
      <BreakfastHeader />
      <div className="mt-8 w-full flex justify-center">
        <GuestForm />
      </div>
    </main>
  )
}