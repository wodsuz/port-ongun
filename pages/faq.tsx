import Questions from "../components/Questions";
import TextPage from "../components/TextPage";
import { QUESTIONS } from "../lib/faq";

const Faq = () => (
  <TextPage>
    <p>Short answers to what people usually want to know before a project starts.</p>
    <Questions questions={QUESTIONS} />
  </TextPage>
);

export default Faq;
