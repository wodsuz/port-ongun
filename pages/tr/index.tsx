import Link from "next/link";
import ProjectNumbers from "../../components/ProjectNumbers";
import ShortAnswer from "../../components/ShortAnswer";
import TextPage from "../../components/TextPage";

const highlights = [
  { label: "Deneyim", value: "7+ yıl" },
  { label: "Odak", value: "Full-stack ve otomasyon" },
  { label: "Konum", value: "Polonya, Avrupa" },
  { label: "Teknoloji", value: "Next.js · React · Python" },
];

const strengths = [
  {
    title: "Ön yüz ve ürün arayüzü",
    about:
      "Kurumsal sitelerden SaaS panellerine ve pazaryerlerine kadar Next.js, React, TypeScript ve Tailwind CSS ile her ekranda çalışan uygulamalar.",
  },
  {
    title: "Otomasyon",
    about:
      "Python, Selenium ve özel araçlarla tarayıcı ve iş akışı otomasyonu. Apllie / Automated Bots gibi iş başvurusu ürünleri de buna dahil.",
  },
  {
    title: "API'ler ve entegrasyonlar",
    about:
      "Ön yüzleri API'lere ve HubSpot, Salesforce, Slack ve LiveChat gibi sistemlere bağlama.",
  },
  {
    title: "Performans ve bakım",
    about:
      "Mevcut web uygulamalarının hızını ve güvenilirliğini artırma, eski kodu adım adım yenileme.",
  },
];

const Home = () => (
  <TextPage>
    <ShortAnswer path="/tr" />
    <p className="text-base font-medium sm:text-lg">
      Mühendislik temeli olan bir yazılım ve web geliştiriciyim. Elektrik ve Elektronik Mühendisliği
      lisansım ve Poznan Teknoloji Üniversitesi&apos;nden Mekatronik, Robotik ve Otomasyon Mühendisliği
      yüksek lisansım var. Bir Erasmus dönemini de Lodz Teknoloji Üniversitesi&apos;nde geçirdim.
      Polonya&apos;da yaşıyorum ve Next.js, React, TypeScript ve Python ile web ürünleri, otomasyon
      araçları ve müşteri platformları geliştiriyorum.
    </p>

    <p className="text-center">
      <Link
        href="/tr/contact"
        className="inline-block px-5 py-2 text-sm text-white rounded-full bg-gradient-to-r from-indigo-purple to-indigo-red hover:scale-105"
      >
        Teklif isteyin
      </Link>
    </p>

    <p>
      Şu anda ABD merkezli Web Scribble&apos;da uzaktan Kıdemli Müşteri Destek Mühendisi olarak
      çalışıyorum. Daha önce Digital Strategies&apos;de JavaScript ve full-stack geliştirici olarak
      kripto para, blok zinciri ve Web3 projelerinde çalıştım. Arimed&apos;deki ilk görevlerimde arayüz
      tasarımı, CAD betikleri ve elektrik mühendisliği otomasyonu vardı.
    </p>
    <p>
      2018&apos;den beri şirket siteleri, pazaryerleri, mentorluk platformları, iş başvurusu otomasyonu,
      yönetim panelleri ve SaaS tarzı uygulamalar geliştirdim. Modern teknolojilere, temiz bir
      kullanıcı deneyimine ve eski sistemleri bakımı kolay çözümlerle yenilemeye önem veriyorum.
    </p>

    <div className="grid grid-cols-2 gap-2 sm:gap-3 md:grid-cols-4">
      {highlights.map(({ label, value }) => (
        <div key={label} className="px-3 py-3 text-center bg-gray-100 rounded-xl dark:bg-dark-200">
          <p className="text-xs tracking-wide text-gray-500 dark:text-gray-400">{label}</p>
          <p className="mt-1 text-sm font-semibold md:text-base">{value}</p>
        </div>
      ))}
    </div>
    <ProjectNumbers />

    <h2>Neler sunuyorum</h2>
    <div className="grid gap-6 md:grid-cols-2">
      {strengths.map(({ title, about }) => (
        <div key={title} className="p-3 bg-gray-200 rounded-lg dark:bg-dark-200">
          <h3 className="font-bold">{title}</h3>
          <p>{about}</p>
        </div>
      ))}
    </div>
    <p>
      <Link href="/projects" className="underline">
        Projelerime bakın (İngilizce)
      </Link>
    </p>
  </TextPage>
);

export default Home;
