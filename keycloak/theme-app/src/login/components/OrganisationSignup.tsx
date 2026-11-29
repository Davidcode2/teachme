import { useRealmName } from "./realmContext";

export function OrganisationSignup({ clientId }: { clientId: string }) {
  if (useRealmName() !== "schreinerei") return null;

  // Use known app URLs, not a destination supplied in the login request.
  const signupUrl = clientId === "schreinerei_pwa_dev"
    ? "http://localhost:5175/signup"
    : "https://schreinerei.jakob-lingel.dev/signup";

  return (
    <div className="auth-signup">
      <a className="auth-link" href={signupUrl}>Neue Organisation erstellen</a>
      <p>
        Nutzt Ihr Betrieb Schreinerei bereits? Wenn Sie noch keinen Zugang haben, bitten Sie
        jemanden aus Ihrem Team um eine Einladung per E-Mail.
      </p>
    </div>
  );
}
