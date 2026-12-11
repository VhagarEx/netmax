import { notFound } from "next/navigation";

export const metadata = {
  title: "Дизайн-система",
  robots: { index: false, follow: false },
};

export default async function UIPage() {
  if (process.env.NODE_ENV === "development") {
    const { Showcase } = await import("./_components/showcase");
    return <Showcase />;
  }
  notFound();
}
