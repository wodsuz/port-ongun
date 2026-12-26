import ShortAnswer from "../../components/ShortAnswer";
import TextPage from "../../components/TextPage";
import { trackContactConversion } from "../../lib/adConversion";
import { CONTACT_EMAIL, SOCIAL_PROFILES } from "../../lib/site";

const Contact = () => (
  <TextPage>
    <ShortAnswer path="/tr/contact" />
    <p>
      Aklınızda bir proje, önceki işlerimle ilgili bir soru veya bir web sitesiyle ilgili bir sorun mu
      var? Bana ulaşmanın en iyi yolu e-postadır.
    </p>

    <h2>E-posta</h2>
    <p>
      <a
        href={`mailto:${CONTACT_EMAIL}`}
        onClick={trackContactConversion}
        className="font-semibold underline"
      >
        {CONTACT_EMAIL}
      </a>
    </p>

    <h2>Yanıt vermemi kolaylaştıran bilgiler</h2>
    <ul className="text-list">
      <li>Neyi yaptırmak, düzeltmek veya otomatikleştirmek istediğiniz ve bunu kimin kullanacağı</li>
      <li>Varsa mevcut web sitenizin veya uygulamanızın adresi</li>
      <li>Düşündüğünüz tarih ve bütçe gibi kesin sınırlar</li>
    </ul>
    <p>Lütfen e-posta ile şifre veya başka gizli bilgiler göndermeyin.</p>

    <h2>Sonra ne olur?</h2>
    <p>
      Fiyat, neyin yapılacağına bağlıdır, bu yüzden sabit bir fiyat listesi yok. İhtiyacınızı kısaca
      anlatıp teklif isteyebilirsiniz. İş başlamadan önce kapsam üzerinde birlikte anlaşırız.
    </p>

    <h2>Profiller</h2>
    <ul className="text-list">
      {SOCIAL_PROFILES.map(({ name, url }) => (
        <li key={name}>
          <a href={url} target="_blank" rel="noopener noreferrer" className="underline">
            {name}
          </a>
        </li>
      ))}
    </ul>

    <h2>Konum</h2>
    <p>
      Polonya, Avrupa. Avrupa ve ABD&apos;deki ekiplerle uzaktan çalışıyorum. Birlikte İngilizce
      çalışabiliriz.
    </p>
  </TextPage>
);

export default Contact;
