"use client";

export default function RegisterAnimalForm() {
	return (
		<>
			<button
				command="show-modal" commandFor="register-modal"
				className="col-start-11 col-span-2 bg-blue-700 text-white p-4 cursor-pointer"
			>
				Tilføj dyr
			</button>
			<dialog id="register-modal">

			</dialog>
		</>
	);
}