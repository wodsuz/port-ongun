import Questions from "../../components/Questions";
import TextPage from "../../components/TextPage";
import { QUESTIONS_TR } from "../../lib/faq";

const Faq = () => (
  <TextPage>
    <p>Bir proje başlamadan önce genellikle merak edilen konulara kısa yanıtlar.</p>
    <Questions questions={QUESTIONS_TR} />
  </TextPage>
);

export default Faq;
