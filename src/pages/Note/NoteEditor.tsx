type Props = {
  value: string;
  onChange: (value: string) => void;
};

export function NoteEditor({ value, onChange }: Props) {
  return (
    <div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
