import Link from "next/link";
import { useRouter } from "next/router";
import { LANG_NAMES, otherVersionOf } from "../lib/i18n";

/** Leads to this page in the other language. */
const LanguageLink = () => {
  const { lang, path } = otherVersionOf(useRouter().pathname);
  return (
    <p className="my-2 text-sm">
      <Link href={path} lang={lang} hrefLang={lang} className="underline">
        {LANG_NAMES[lang]}
      </Link>
    </p>
  );
};

export default LanguageLink;
