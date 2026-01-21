import { Item } from "./item"

export interface Agentoutput {
    RecommendedProducts: Item[];
    Justification: string;
    Category: string;
}