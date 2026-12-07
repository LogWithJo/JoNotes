import Form from "./Form";

type FormPreviewProps = {
  email: string;
  password: string;
  onEmailChange: (value: string) => void;
  onPasswordChange: (value: string) => void;
  handleSubmit: () => void;
  isPending: boolean;
  isError: boolean;
};

function FormPreview({
  email,
  password,
  onEmailChange,
  onPasswordChange,
  handleSubmit,
  isPending,
  isError,
}: FormPreviewProps) {
  return (
    <div className="w-full max-w-md">
      <Form
        email={email}
        password={password}
        onEmailChange={onEmailChange}
        onPasswordChange={onPasswordChange}
        handleSubmit={handleSubmit}
        isPending={isPending}
        isError={isError}
      />
    </div>
  );
}

export default FormPreview;
