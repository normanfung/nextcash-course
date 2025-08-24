import Link from "next/link";

export default function DashBoardPage() {
    return (
        <Link href="/dashboard/transactions/new">
            New Transaction
        </Link>
    )
}