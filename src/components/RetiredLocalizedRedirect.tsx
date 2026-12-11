import { Navigate, useParams } from "react-router-dom";
import { getRetiredLocalizedTarget } from "@/seo/retiredBlueprintRedirects";

// In-app fallback for retired /:language/ai-betting/:topic URLs. Sends each
// one to the same page as the server 301, so a crawler that renders the
// client sees one consistent destination.
export const RetiredLocalizedRedirect = () => {
  const { language, topic } = useParams();
  return <Navigate to={getRetiredLocalizedTarget(`/${language}/ai-betting/${topic}`)} replace />;
};
