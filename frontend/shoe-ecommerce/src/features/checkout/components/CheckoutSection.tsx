interface Props {
  number: number;
  title: string;
  children: React.ReactNode;
}

export default function CheckoutSection({ number, title, children }: Props) {
  return (
    <div className="checkout-section">
      <div className="section-header">
        <div className="section-number">{number}</div>
        <h3>{title}</h3>
      </div>
      <div className="section-content">{children}</div>
    </div>
  );
}
