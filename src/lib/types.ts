export interface KirbyPage {
	id: string;
	title: string;
	slug: string;
	text?: string;
	children?: KirbyPage[]; // Children are also KirbyPages
	images?: KirbyImage[];
}

export type Section =
	| { type: "events"; id: string; title: string; slug: string }
	| { type: "recordings"; id: string; title: string; slug: string }
	| {
			type: "neubau";
			id: string;
			title: string;
			slug: string;
			content: { text?: string; images?: KirbyImage[] };
	  }
	| { type: "headerSection"; id: string; title: string; slug: string; content: KirbyPage[] }
	| { type: "contentSection"; id: string; title: string; slug: string; content: { text?: string } };

export interface Track {
	id: string;
	year: string;
	sortDate: string;
	displayDate: string;
	title: string;
	externalUrl: string;
}

export interface KirbyVideo {
	url: string;
	mime: string;
}

export interface KirbyImage {
	url: string;
	uuid: string;
}

export interface ImageBlockContent {
	image: string[];
}

export interface ImageBlock {
	content: ImageBlockContent;
}

export interface ProgrammEvent {
	id: string;
	date: string; // The original date string from Kirby
	formattedDate: string;
	formattedEndDate?: string;
	time?: string;
	organizer?: string;
	location?: string;
	text?: string;
	title: string;
	thumbnailUrl?: string;
	videoUrl?: string;
	slug: string;
	// Derived properties
	fullText?: string;
	year: number;
	displayDate: string;
	displayTime: string;
	// New properties from KQL query
	images?: KirbyImage[];
	imageBlocks?: ImageBlock[]; // Now typed!
	videos?: KirbyVideo[];
	firstImageAttrs?: {
		src?: string;
		srcset?: string;
		sizes?: string;
	} | null;
}
