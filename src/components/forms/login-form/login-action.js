"use server";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

import { loginFormSchema } from "@/library/schemas";
import serverFetch from "@/library/server-fetch";
import z from "zod";

export default async function loginAction(prevState, formData) {
	const cookieStore = await cookies()

	// const username = formData.get("username")
	// const password = formData.get("password")
	const { username, password } = Object.fromEntries(formData);

	const validated = loginFormSchema.safeParse({ username, password });
	if (!validated.success) {
		return {
			username,
			password,
			error: z.flattenError(validated.error).fieldErrors
		};
	}

	
		const data = await serverFetch({
			endpoint: "http://localhost:4000/auth/token",
			method: "POST",
			body: {
				username: validated.data.username,
				password: validated.data.password
			}
		})


		console.log(data);

		cookieStore.set("token", data.token, {
			maxAge: 3600,
			sameSite: "strict",
		})
		cookieStore.set("hemmelighed", "Det er snart jul!!! Shhh!!!")
		
		redirect("/admin")


}