import { destination } from "@/features/auth/request";
import { AccountForm } from "@/features/auth/account-form";
export const metadata = { title: "Регистрация" };

export default async function RegisterPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string; created?: string }>;
}) {
  const params = await searchParams;
  return (
    <AccountForm
      next={destination(params.next ?? null)}
      created={params.created === "1"}
      register
    />
  );
}
