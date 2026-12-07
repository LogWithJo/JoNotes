import { BookOpenText } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLoginuseQuery } from "@/queries/queries";
import FormPreview from "./components/FormPreview";
import Preview from "./components/Preview";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { mutate: loginFn, isPending, isError } = useLoginuseQuery();
  const navigate = useNavigate();

  function handleSubmit() {
    if (isPending) return;

    if (!email || !password) {
      alert("Please enter both email and password.");
      return;
    }

    loginFn({ email, password }, { onSuccess: () => navigate("/notes/all") });
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(124,58,237,0.14),transparent_28%),radial-gradient(circle_at_bottom_right,_rgba(59,130,246,0.12),transparent_22%),var(--background)] px-4 py-8 sm:px-6 lg:px-10">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-10 top-16 size-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute bottom-12 right-12 size-80 rounded-full bg-cyan-500/10 blur-3xl" />
      </div>

      <div className="relative grid w-full max-w-6xl overflow-hidden rounded-[32px] border border-border bg-card/75 shadow-[0_30px_100px_rgba(15,23,42,0.14)] backdrop-blur-xl lg:grid-cols-[1.02fr_1.3fr]">
        <div className="flex items-center justify-center bg-gradient-to-br from-muted/80 via-card to-background p-6 sm:p-8 lg:p-10">
          <div className="w-full max-w-lg">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-inner shadow-primary/10">
                <BookOpenText className="size-5" />
              </div>
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-muted-foreground">
                  Workspace
                </p>
                <h2 className="text-xl font-semibold text-foreground">
                  JoNotes
                </h2>
              </div>
            </div>

            <div className="mb-8 space-y-3">
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-primary">
                Welcome back
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                Sign in to your workspace
              </h1>
              <p className="max-w-md text-sm leading-6 text-muted-foreground">
                Capture ideas, plan your week, and keep every note in one calm,
                focused place.
              </p>
            </div>

            <FormPreview
              email={email}
              password={password}
              onEmailChange={setEmail}
              onPasswordChange={setPassword}
              handleSubmit={handleSubmit}
              isPending={isPending}
              isError={isError}
            />
          </div>
        </div>

        <div className="flex min-h-[30vh] items-center justify-center bg-background/70 p-4 sm:p-6 lg:p-0">
          <Preview email={email} password={password} />
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
