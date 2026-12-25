import ErrorPage from "../components/ErrorPage";

const NotFound = () => (
  <ErrorPage
    title="Page not found"
    text="This address does not exist, or the page has moved. These links lead you back."
  />
);

export default NotFound;
