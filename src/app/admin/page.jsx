import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export default async function AdminPage() {
    const cookieStore = await cookies()
    console.log(cookieStore.has("token"))

    !cookieStore.has("token") && redirect("/login")

    return (
        <h1>Det her er Admin siden... </h1>
    )
}