import { AlertCircle, ArrowRight, Check, Lock, Mail } from "lucide-react";

type FormProps = {
  email: string;
  password: string;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  handleSubmit: () => void;
  isPending: boolean;
  isError: boolean;
};

function Form({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  handleSubmit,
  isPending,
  isError,
}: FormProps) {
  return (
    <div className="w-full rounded-[28px] border border-border/80 bg-background/75 p-5 shadow-[0_22px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-foreground">Sign in</p>
          <p className="text-xs text-muted-foreground">
            Use your account details
          </p>
        </div>
        <div className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-primary">
          <Check className="size-3" />
          Secure
        </div>
      </div>

      {isError && (
        <div className="mb-4 flex items-start gap-3 rounded-2xl border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
          <div className="mt-0.5 rounded-full bg-destructive/10 p-1">
            <AlertCircle className="size-4" />
          </div>
          <div>
            <p className="font-medium">Login failed</p>
            <p className="text-xs text-destructive/80">
              Please check your email and password and try again.
            </p>
          </div>
        </div>
      )}

      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!isPending) handleSubmit();
        }}
      >
        <label className="block text-sm text-foreground">
          <span className="mb-2 flex items-center justify-between text-muted-foreground">
            <span>Email</span>
          </span>
          <div className="relative">
            <Mail className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="email"
              value={email}
              onChange={(event) => onEmailChange(event.target.value)}
              placeholder="name@example.com"
              disabled={isPending}
              className="w-full rounded-2xl border border-border bg-card/80 py-3 pl-10 pr-3 text-base text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        </label>

        <label className="block text-sm text-foreground">
          <span className="mb-2 flex items-center justify-between text-muted-foreground">
            <span>Password</span>
          </span>
          <div className="relative">
            <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="password"
              value={password}
              onChange={(event) => onPasswordChange(event.target.value)}
              placeholder="••••••••"
              disabled={isPending}
              className="w-full rounded-2xl border border-border bg-card/80 py-3 pl-10 pr-3 text-base text-foreground outline-none transition placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        </label>
      </form>

      <div className="mt-5 flex items-center justify-between gap-3 text-sm">
        <label className="flex items-center gap-2 text-muted-foreground">
          <input
            type="checkbox"
            disabled={isPending}
            className="size-4 rounded border-border bg-card text-primary focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
          />
          Remember me
        </label>
        <a href="#" className="font-medium text-primary hover:text-primary/80">
          Forgot password?
        </a>
      </div>

      <button
        type="submit"
        onClick={() => {
          if (!isPending) handleSubmit();
        }}
        disabled={isPending}
        aria-busy={isPending}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-80"
      >
        {isPending ? (
          <>
            <span className="relative flex size-4 items-center justify-center">
              <span className="absolute inset-0 animate-ping rounded-full border border-white/60" />
              <span className="absolute inset-1 rounded-full border-2 border-white/70 border-t-transparent animate-spin" />
            </span>
            Signing in...
          </>
        ) : (
          <>
            Continue
            <ArrowRight className="size-4" />
          </>
        )}
      </button>
    </div>
  );
}

export default Form;
