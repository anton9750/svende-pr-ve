
// #type - A single class result on the Search page
export interface SearchClass {
    id: string;
    name: string;
    image: string | null;
}

// #type - A single trainer result on the Search page
export interface SearchTrainer {
    id: string;
    name: string;
    slug: string;
    profileImage: string | null;
    bio: string | null;
}

// #type - Full response for GET /api/search
export interface SearchResponse {
    query: string;
    classes: SearchClass[];
    trainers: SearchTrainer[];
}
