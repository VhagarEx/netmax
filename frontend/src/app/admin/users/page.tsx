import { privateRead, requireAdmin } from "@/features/auth/server";
import type { Viewer } from "@/features/auth/types";
export const metadata = { title: "Пользователи" };
export default async function Users() {
  await requireAdmin();
  const users = await privateRead<Viewer[]>("auth/users");
  return (
    <>
      <h1 className="type-page mb-7">Пользователи</h1>
      <table className="w-full table-fixed text-left text-sm">
        <thead className="text-muted-foreground">
          <tr>
            <th className="pb-3">Логин</th>
            <th className="hidden pb-3 sm:table-cell">Имя</th>
            <th className="w-36 pb-3 text-right">Роль</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} className="border-t border-border">
              <td className="py-4 wrap-anywhere">{u.username}</td>
              <td className="hidden pr-2 wrap-anywhere sm:table-cell">
                {u.firstName} {u.lastName}
              </td>
              <td className="text-right">
                {u.admin ? "Администратор" : "Зритель"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
