import { Link } from "react-router-dom";

interface Crumb {
  label: string;
  to?: string;
}

export default function PageTitle({
  title,
  crumbs,
}: {
  title: string;
  crumbs: Crumb[];
}) {
  return (
    <div className="page-title light-background">
      <div className="container d-lg-flex justify-content-between align-items-center">
        <h1 className="mb-2 mb-lg-0">{title}</h1>
        <nav className="breadcrumbs">
          <ol>
            {crumbs.map((c) =>
              c.to ? (
                <li key={c.label}>
                  <Link to={c.to}>{c.label}</Link>
                </li>
              ) : (
                <li key={c.label} className="current">
                  {c.label}
                </li>
              ),
            )}
          </ol>
        </nav>
      </div>
    </div>
  );
}
