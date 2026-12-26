import Questions from "../components/Questions";
import ShortAnswer from "../components/ShortAnswer";
import TextPage from "../components/TextPage";
import { QUESTIONS } from "../lib/faq";

const Faq = () => (
  <TextPage>
    <ShortAnswer path="/faq" />
    <p>Short answers to what people usually want to know before a project starts.</p>
    <Questions questions={QUESTIONS} />
  </TextPage>
);

export default Faq;
