export interface Festival {
	name: string;
	timing: string;
	category: string;
	description: string;
	image: string;
	alt: string;
}

export const festivals: Festival[] = [
	{
		name: "Kinabayo Festival",
		timing: "July · dates vary by annual program",
		category: "Festival",
		description:
			"Dapitan’s signature celebration features cultural presentations and a horse-pageant tradition inspired by the story of Saint James. Confirm the current program with local organizers.",
		image:
			"https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?auto=format&fit=crop&w=1000&q=82",
		alt: "Colorful community festival celebration",
	},
	{
		name: "Feast of St. James the Greater",
		timing: "July · feast day is July 25",
		category: "Religious & community",
		description:
			"A religious observance connected with the city’s patron and the season of the Kinabayo celebrations. Parish activities and public events vary each year.",
		image:
			"https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=82",
		alt: "Community gathering during a cultural celebration",
	},
	{
		name: "Rizal Day Commemorations",
		timing: "December 30",
		category: "Historical commemoration",
		description:
			"Dapitan marks the national day honoring José Rizal with local ceremonies and activities connected to his life and legacy.",
		image:
			"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1000&q=82",
		alt: "Memorial monument in a landscaped public space",
	},
	{
		name: "Rizal’s Birth Anniversary",
		timing: "June 19",
		category: "Historical commemoration",
		description:
			"A citywide opportunity to revisit Rizal’s story and his years in Dapitan through commemorative and educational activities.",
		image:
			"https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1000&q=82",
		alt: "Historic monument framed by trees",
	},
];
