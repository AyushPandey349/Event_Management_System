import { UsersTable } from "@/components/admin/UsersTable";
import { users } from "@/lib/data";

export default function ManageUsersPage() {
    return (
        <div>
            <h1 className="font-headline text-3xl font-semibold mb-6">Manage Users</h1>
            <UsersTable users={users} />
        </div>
    )
}
