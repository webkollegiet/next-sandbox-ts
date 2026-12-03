"use client";
import Image from "next/image";
import { deleteSingleAnimal } from "@/data-access-layer/animals";

export default function AnimalAdminCard({ animal }) {
	async function handleDelete() {
		if (confirm("Er du sikker på, du vil slette " + animal.name + "?")) {
			await deleteSingleAnimal(animal.id);
		}
	}

	return (
		<article className="border flex items-center justify-between">
			<Image src={animal.asset.url} alt="" width="300" height="200" />
			<h2>{animal.name}</h2>
			<button className="bg-blue-700 text-white p-4 cursor-pointer">Rediger</button>
			<button
				className="bg-red-700 text-white p-4 cursor-pointer"
				onClick={handleDelete}
			>
				Slet
			</button>
		</article>
	);
}