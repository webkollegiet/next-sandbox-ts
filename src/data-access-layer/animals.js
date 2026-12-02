"use server";

import serverFetch from "@/library/server-fetch";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";

export async function getAllAnimals() {
	"use cache";
	return await serverFetch({ endpoint: "/animals" });
}

export async function deleteSingleAnimal(id) {
	const cookieStore = await cookies();
	if (!cookieStore.has("token"))
		throw new Error("NO_TOKEN");

	const tokenCookie = cookieStore.get("token");
	const result = await serverFetch({ endpoint: `/animals/${id}`, method: "DELETE", authorization: `Bearer ${tokenCookie.value}` });

	revalidatePath("/admin");

	return result;
}