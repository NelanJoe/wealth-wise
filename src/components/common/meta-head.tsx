export default function MetaHead({ title }: { title: string }) {
  const pageTitle = `${title} | Wealth Wise`;
  const description = "Aplikasi Perencanaan Keuangan Bersama Wealth Wise";

  return (
    <>
      <title>{pageTitle}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={description} />
      <meta
        property="og:image"
        content="https://wealth-wise-eight.vercel.app/assets/logo.webp"
      />
      <meta property="og:image:alt" content="logo wealth wise" />
    </>
  );
}
