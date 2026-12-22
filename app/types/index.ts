export interface Character {
  id: number; //The id of the character.
  name: string; //The name of the character.
  status: "Alive" | "Dead" | "unknown"; //The status of the character ('Alive', 'Dead' or 'unknown').
  species: string; //The species of the character.
  type: string; //The type or subspecies of the character.
  gender: "Female" | "Male" | "Genderless" | "unknown"; //The gender of the character ('Female', 'Male', 'Genderless' or 'unknown').
  origin: {
    name: string;
    url: string;
  }; //Name and link to the character's origin location.
  location: {
    name: string;
    url: string;
  }; //Name and link to the character's last known location endpoint.
  image: string; //Link to the character's image. All images are 300x300px and most are medium shots or portraits since they are intended to be used as avatars.
  episode: string[]; //List of episodes in which this character appeared.
  url: string; //Link to the character's own URL endpoint.
  created: string; //Time at which the character was created in the database.
}

export interface CharacterListQuery {
  page?: number;
  name?: string;
  status?: string;
  species?: string;
  type?: string;
  gender?: string;
}

export interface Episode {
  id: number;
  name: string;
  air_date: string;
  episode: string;
  characters: string[];
  url: string;
  created: string;
}

export interface EpisodesListQuery {
  page?: number;
  name?: string;
  episode?: string;
}

export interface Location {
  id: number;
  name: string;
  type: string;
  dimension: string;
  residents: string[];
  url: string;
  created: string;
}

export interface LocationsListQuery {
  page?: number;
  name?: string;
  type?: string;
  dimension?: string;
}

export interface RamApiListResponse<T> {
  info: {
    count: number;
    pages: number;
    next: string;
    prev: string;
  };

  results: T[];
}
