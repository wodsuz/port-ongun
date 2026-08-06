import { useEffect } from "react";
import { useRouter } from "next/router";

const PaymentRedirect = () => {
  const router = useRouter();

  useEffect(() => {
    router.replace("/payment");
  }, [router]);

  return (
    <div className="px-6 py-10 text-center">
      Redirecting to private payment access...
    </div>
  );
};

export default PaymentRedirect;
