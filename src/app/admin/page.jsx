import { getAllAnimals } from "@/data-access-layer/animals";
import AnimalAdminCard from "@/components/cards/animal-admin";
import BlockSection from "@/components/block-section";
import RegisterAnimalForm from "@/components/forms/register-animal-form";

export default async function AdminPage() {
	const animals = await getAllAnimals();

	return (
		<BlockSection>
			<h1 className="col-span-10">Admin</h1>
			<RegisterAnimalForm />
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