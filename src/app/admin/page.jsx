import { getAllAnimals } from "@/data-access-layer/animals";
import AnimalAdminCard from "@/components/cards/animal-admin";
import BlockSection from "@/components/block-section";

export default async function AdminPage() {
	const animals = await getAllAnimals();

	return (
		<BlockSection>
			<h1 className="col-span-10">Admin</h1>
			<button className="col-start-11 col-span-2 bg-blue-700 text-white p-4 cursor-pointer">Tilføj dyr</button>
			<ul className="flex flex-col gap-4 col-span-12">
				{animals.map(animal => (
					<li key={animal.id}>
						<AnimalAdminCard animal={animal} />
					</li>
				))}
			</ul>
		</BlockSection>
	);
}