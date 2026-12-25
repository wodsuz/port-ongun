import ErrorPage from "../components/ErrorPage";

const ServerError = () => (
  <ErrorPage
    title="Something went wrong"
    text="The page could not be shown. Please try again in a moment, or use one of these links."
  />
);

export default ServerError;
