import {
  BookOpenText,
  Check,
  FileText,
  Search,
  Sparkles,
  Star,
  StickyNote,
} from "lucide-react";

const notes = [
  { title: "Product launch", time: "09:30", accent: "bg-primary/10" },
  { title: "Travel ideas", time: "11:15", accent: "bg-secondary" },
  { title: "Daily brief", time: "17:45", accent: "bg-accent" },
];

const checklist = [
  "Prepare release summary",
  "Review customer insights",
  "Capture tomorrow's ideas",
];

type PreviewProps = {
  email: string;
  password: string;
};

function Preview({ email, password }: PreviewProps) {
  const safeEmail = email?.trim() || "hello@jonotes.app";
  const maskedPassword = password
    ? "•".repeat(Math.min(password.length, 12))
    : "••••••••";

  return (
    <div className="flex h-full min-h-[calc(100vh-2rem)] w-full items-center justify-center overflow-hidden rounded-[32px] border border-border bg-gradient-to-br from-background via-card to-muted p-3 shadow-[0_30px_80px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:min-h-[calc(100vh-3rem)] lg:min-h-[calc(100vh-2rem)]">
      <div className="w-full max-w-2xl rounded-[26px] border border-border bg-card/80 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary">
              <BookOpenText className="size-5" />
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                Workspace
              </p>
              <p className="text-base font-semibold text-foreground">JoNotes</p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-[11px] font-medium text-primary">
            <Sparkles className="size-3.5" />
            Daily brief
          </div>
        </div>

        <div className="mt-4 grid gap-4 lg:grid-cols-[0.9fr_1.35fr]">
          <div className="space-y-3">
            <div className="flex items-center justify-between rounded-2xl border border-border bg-muted/70 px-3 py-2">
              <div className="flex items-center gap-2">
                <div className="flex size-8 items-center justify-center rounded-xl bg-secondary text-muted-foreground">
                  <Search className="size-4" />
                </div>
                <p className="text-sm font-medium text-foreground">
                  Find notes
                </p>
              </div>
              <span className="text-xs text-muted-foreground">12</span>
            </div>

            {notes.map((note) => (
              <div
                key={note.title}
                className="rounded-2xl border border-border bg-muted/60 p-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <div
                      className={`flex size-9 items-center justify-center rounded-xl ${note.accent}`}
                    >
                      <StickyNote className="size-4 text-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {note.title}
                      </p>
                      <p className="text-[11px] text-muted-foreground">
                        {note.time}
                      </p>
                    </div>
                  </div>
                  <Star className="size-4 text-amber-400" />
                </div>
              </div>
            ))}
          </div>

          <div className="rounded-[24px] border border-border bg-background/80 p-4">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-primary">
                  Account
                </p>
                <h3 className="mt-2 text-xl font-semibold text-foreground">
                  {safeEmail}
                </h3>
              </div>

              <div className="flex size-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <FileText className="size-4" />
              </div>
            </div>

            <div className="space-y-3">
              {checklist.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-muted/70 px-3 py-2.5 text-sm text-foreground"
                >
                  <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
                    <Check className="size-3" />
                  </span>
                  {item}
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-2xl border border-primary/20 bg-primary/5 p-4">
              <p className="text-[10px] uppercase tracking-[0.2em] text-primary">
                Login preview
              </p>
              <div className="mt-3 space-y-2 text-sm text-foreground">
                <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card/80 px-3 py-2">
                  <span className="text-muted-foreground">Email</span>
                  <span className="truncate font-medium text-foreground">
                    {safeEmail}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card/80 px-3 py-2">
                  <span className="text-muted-foreground">Password</span>
                  <span className="font-medium text-foreground">
                    {maskedPassword}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Preview;
