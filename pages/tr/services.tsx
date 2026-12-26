import Link from "next/link";
import ShortAnswer from "../../components/ShortAnswer";
import TextPage from "../../components/TextPage";

const SERVICES_TR = [
  {
    title: "Kurumsal web siteleri",
    text: "Ne sunduğunuzu gösteren, güven veren ve size ulaşmayı kolaylaştıran siteler. Next.js, TypeScript ve Tailwind CSS ile telefonlarda da büyük ekranlarda da iyi çalışacak şekilde geliştiriyorum. Birkaç sayfalık bir site yeterliyse ve metinleri her hafta kendiniz değiştirmek istiyorsanız, hazır bir site aracı daha uygun olabilir.",
    examples: "Örnekler: Protna, Kuzeyind, Kzy Rubber, Barkher",
  },
  {
    title: "Web uygulamaları ve yönetim panelleri",
    text: "Bir ekip çok fazla tabloyla çalışıyorsa, bir web uygulaması verileri ve günlük adımları tek bir yerde toplayabilir. Önce kimin neyi görüp değiştirebileceğine ve ilk sürümün hangi işi çözmesi gerektiğine karar verin.",
    examples: "Örnekler: Cogrova, WS Tools Stats, SebPro, MentorConnect",
  },
  {
    title: "Online mağazalar ve pazaryerleri",
    text: "Mağazada kendi ürünlerinizi satarsınız. Pazaryerinde ise birçok satıcı ürün sunar, bu yüzden satıcı hesapları, kurallar ve ödemelerin paylaştırılması da gerekir. Kart bilgileri her zaman doğrudan ödeme kuruluşuna gitmelidir.",
    examples: "Örnek: Iyzico ile ödeme alan Boxorn",
  },
  {
    title: "Tarayıcı otomasyonu",
    text: "Bugün bir kişinin yaptığı tıklama, kopyalama ve form doldurma işlerini bir program yapabilir. Bu araçları Python ve Selenium ile veya tarayıcı eklentisi olarak geliştiriyorum. Her durum farklıysa veya web sitesi otomatik kullanımı yasaklıyorsa işi bir insana bırakmak daha doğrudur.",
    examples: "Örnekler: Apllie, Automated Bots, Bizmtch",
  },
  {
    title: "Web3 uygulamaları",
    text: "Ziyaretçinin kendi cüzdanı üzerinden bir blok zinciriyle konuşan web uygulamaları. MetaMask akışları ile ERC-20 ve ERC-721 token entegrasyonlarında deneyimim var. Kayıtları zaten tek bir şirket tutuyorsa normal bir veritabanı daha basit ve daha ucuzdur.",
    examples: "Örnek: ePassport NFT",
  },
];

const Services = () => (
  <TextPage>
    <ShortAnswer path="/tr/services" />
    <p>
      En sık geliştirdiğim proje türleri bunlar. Her biri için ne gerektiğini ve daha basit bir çözümün
      ne zaman yeterli olduğunu kısaca anlattım.
    </p>
    {SERVICES_TR.map(({ title, text, examples }) => (
      <section key={title} className="p-4 bg-gray-200 rounded-lg dark:bg-dark-200">
        <h2 className="!pt-0">{title}</h2>
        <p className="mt-1">{text}</p>
        <p className="mt-1 font-semibold">{examples}</p>
      </section>
    ))}
    <p>
      Tüm örnekleri{" "}
      <Link href="/projects" className="underline">
        projeler sayfasında (İngilizce)
      </Link>{" "}
      görebilirsiniz. Projenizi{" "}
      <Link href="/tr/contact" className="underline">
        bir e-postayla anlatın
      </Link>{" "}
      ve teklif isteyin.
    </p>
  </TextPage>
);

export default Services;
