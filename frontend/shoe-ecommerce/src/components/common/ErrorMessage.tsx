interface ErrorMessageProps {
  message: string;
}

export default function ErrorMessage({ message }: ErrorMessageProps) {
  return (
    <div className="alert alert-danger text-center" role="alert">
      {message}
    </div>
  );
}
