"use client";
import { useState } from "react";
import { FaX } from "react-icons/fa6";
import registerAnimalAction from "./register-animal-action";

export default function RegisterAnimalForm() {
	const [step, setStep] = useState(1);
	const [name, setName] = useState("");
	const [description, setDescription] = useState("");
	const [file, setFile] = useState(null);
	const [preview, setPreview] = useState(null);

	async function submitHandler(event) {
		event.preventDefault();

		const formData = new FormData();
		formData.append("name", name);
		formData.append("description", description);
		formData.append("image", file);

		await registerAnimalAction(null, formData);
	}

	return (
		<>
			<button
				command="show-modal"
				commandfor="register-modal"
				className="col-start-11 col-span-2 bg-blue-700 text-white p-4 cursor-pointer"
			>
				Tilføj dyr
			</button>
			<dialog
				id="register-modal"
				className="w-2xl rounded-md mx-auto h-80 mt-20 p-4 drop-shadow-2xl"
			>
				<header className="flex justify-between h-1/5 items-start">
					<h2 className="text-2xl font-bold">Registrer et dyr</h2>
					<button command="close" commandfor="register-modal">
						<FaX />
					</button>
				</header>
				{step === 1 && (
					<form className="flex flex-col justify-between h-4/5">
						<div className="my-2">
							<p className="italic">Hvad hedder dyret?</p>
							<label className="flex flex-col">
								<span>Navn</span>
								<input
									type="text"
									name="name"
									defaultValue={name}
									onChange={event => setName(event.target.value)}
									className="border p-2 rounded-md"
								/>
							</label>
						</div>
						<footer className="flex place-content-end">
							<button onClick={() => setStep(step + 1)} className="bg-blue-600 text-white p-2 rounded-md font-semibold">Næste</button>
						</footer>
					</form>
				)}
				{step === 2 && (
					<form className="flex flex-col justify-between h-4/5">
						<div className="my-2">
							<p className="italic">Hvordan vil du beskrive dyret?</p>
							<label className="flex flex-col">
								<span>Beskrivelse</span>
								<textarea
									name="description"
									defaultValue={description}
									onChange={event => setDescription(event.target.value)}
									rows={4}
									className="border p-2 rounded-md resize-none"
								/>
							</label>
						</div>
						<footer className="flex justify-between">
							<button onClick={() => setStep(step - 1)} className="bg-gray-200 p-2 rounded-md font-semibold">Tilbage</button>
							<button onClick={() => setStep(step + 1)} className="bg-blue-600 text-white p-2 rounded-md font-semibold">Næste</button>
						</footer>
					</form>
				)}
				{step === 3 && (
					<form className="flex flex-col justify-between h-4/5">
						<div className="my-2">
							<p className="italic">Har du et godt billede af dyret?</p>
							<label className="flex flex-col">
								<span>Upload billede</span>
								<input
									type="file"
									name="file"
									onChange={event => {
										setPreview(URL.createObjectURL(event.target.files[0]));
										setFile(event.target.files);
									}}
									className="border p-2 rounded-md"
								/>
							</label>
						</div>
						{preview && <img src={preview} alt="" className="w-20 h-auto" />}
						<p>{file && file.name}</p>
						<footer className="flex justify-between">
							<button onClick={() => setStep(step - 1)} className="bg-gray-200 p-2 rounded-md font-semibold">Tilbage</button>
							<button onClick={() => setStep(step + 1)} className="bg-blue-600 text-white p-2 rounded-md font-semibold">Næste</button>
						</footer>
					</form>
				)}
				{step === 4 && (
					<form onSubmit={submitHandler}>
						<p>Er disse oplysninger korrekte?</p>
						<h3>{name}</h3>
						<p>{description}</p>
						{preview && <img src={preview} alt="" className="w-20 h-auto" />}
						<button type="submit">Ja, gem dyret</button>
					</form>
				)}
			</dialog>
		</>
	);
}