import { useNavigate } from "react-router-dom";
import UserCard from "../components/UserCard";
import { ArrowLeftIcon, PrinterIcon, ShieldCheckIcon } from "../components/Icons";

function CardPage({ user }) {
  const navigate = useNavigate();

  return (
    <div className="bg-grid flex min-h-screen flex-col items-center justify-center px-4 py-10 sm:px-6">
      {user ? (
        <div className="animate-fade-up w-full max-w-md">
          <div className="mb-6 text-center">
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-primary-soft text-primary">
              <ShieldCheckIcon className="h-5 w-5" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-semibold text-ink">Your digital card is ready</h1>
            <p className="mt-1.5 text-sm text-ink-soft">Here's a summary of the details you submitted.</p>
          </div>

          <UserCard name={user.name} age={user.age} nic={user.nic} variant="full" />

          <div className="no-print mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              onClick={() => navigate("/")}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-white px-4 py-3 text-sm font-semibold text-ink shadow-sm transition-all hover:border-primary/40 hover:text-primary active:scale-[0.99]"
            >
              <ArrowLeftIcon className="h-4 w-4" />
              Back to form
            </button>

            <button
              onClick={() => window.print()}
              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-dark active:scale-[0.99]"
            >
              <PrinterIcon className="h-4 w-4" />
              Print card
            </button>
          </div>
        </div>
      ) : (
        <div className="animate-fade-up w-full max-w-sm rounded-2xl border border-border bg-surface p-8 text-center shadow-card">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-danger-soft text-danger">
            <ShieldCheckIcon className="h-5 w-5" />
          </div>
          <h1 className="mt-4 font-display text-xl font-semibold text-ink">No user data found</h1>
          <p className="mt-2 text-sm text-ink-soft">
            Fill in the form first so we can generate your digital card.
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-dark active:scale-[0.99]"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Go to form
          </button>
        </div>
      )}
    </div>
  );
}

export default CardPage;
