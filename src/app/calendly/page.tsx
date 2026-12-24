import { getProviderToken } from "@/providerToken";

import NotLoggedInPage from "@/app/calendly/NotLoggedInPage";
import LoggedInPage from "@/app/calendly/LoggedInPage";

export default async function CalendlyPage() {
  const session = await getProviderToken("calendly");

  if (!session) {
    return <NotLoggedInPage />;
  }

  return <LoggedInPage />;
}
