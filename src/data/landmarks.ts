export interface Landmark {
	name: string;
	category: string;
	location: string;
	description: string;
	image: string;
	alt: string;
	featured?: boolean;
}

export const landmarks: Landmark[] = [
	{
		name: "José Rizal Memorial Protected Landscape",
		category: "Protected landscape",
		location: "Talisay, Dapitan",
		description:
			"The Talisay estate preserves the place where José Rizal lived during his exile in Dapitan from 1892 to 1896.",
		image:
			"https://images.unsplash.com/photo-1555881400-74d7acaacd8b?auto=format&fit=crop&w=1000&q=82",
		alt: "Historic landscape with a traditional building",
		featured: true,
	},
	{
		name: "Casa Residencia",
		category: "Rizal shrine",
		location: "Rizal Shrine, Talisay",
		description:
			"The reconstructed main residence at the Talisay estate, interpreted as the home Rizal built and lived in.",
		image:
			"https://images.unsplash.com/photo-1527482797697-8795b05a13fe?auto=format&fit=crop&w=1000&q=82",
		alt: "Green garden and heritage residence",
		featured: true,
	},
	{
		name: "Casa Redonda",
		category: "Rizal shrine",
		location: "Rizal Shrine, Talisay",
		description:
			"The round, stilt-raised structure at the shrine grounds, associated with Rizal’s students and medical work.",
		image:
			"https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=82",
		alt: "Coastal landscape near Dapitan",
		featured: true,
	},
	{
		name: "Relief Map of Mindanao",
		category: "Civic landmark",
		location: "Dapitan City Plaza",
		description:
			"A large relief map set in the plaza, traditionally attributed to Rizal and created with the help of his pupils.",
		image:
			"https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=82",
		alt: "Aerial view of a mountainous landscape",
	},
	{
		name: "St. James the Greater Church",
		category: "Historic church",
		location: "City center, Dapitan",
		description:
			"A historic parish church near the plaza and an enduring part of Dapitan’s town-center heritage.",
		image:
			"https://images.unsplash.com/photo-1548625361-ec8537a6d9fc?auto=format&fit=crop&w=1000&q=82",
		alt: "Historic stone church facade",
	},
	{
		name: "Ilihan Hill",
		category: "Nature & viewpoint",
		location: "Dapitan City",
		description:
			"A local hilltop destination offering an elevated view across Dapitan and its surrounding landscape.",
		image:
			"https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=82",
		alt: "Green hills overlooking a valley",
	},
	{
		name: "Aliguay Island",
		category: "Island & marine life",
		location: "Off the coast of Dapitan",
		description:
			"An offshore island known for clear coastal waters. Arrange transport and check local sea conditions before setting out.",
		image:
			"https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1000&q=82",
		alt: "Tropical island shoreline and turquoise water",
	},
	{
		name: "Dapitan City Plaza",
		category: "Civic heritage",
		location: "City center, Dapitan",
		description:
			"A walkable public square at the heart of the old town, close to the church and the Mindanao relief map.",
		image:
			"https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1000&q=82",
		alt: "Tree-lined public square at dusk",
	},
];
