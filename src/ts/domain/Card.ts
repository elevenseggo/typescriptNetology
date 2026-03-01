import Buyable from './Buyable';
export default class Card implements Buyable {
    id: number;
    name: string;
    price: number;
    ogName: string;
    tag: string;
    year: string;
    country: string;
    slogan: string;
    genre: string;
    time: string;
    posterUrl: string;
    
    constructor(
    id: number,
    name: string,
    price: number,
    ogName: string,
    tag: string,
    year: string,
    country: string,
    slogan: string,
    genre: string,
    time: string,
    posterUrl: string
    )
    {
        this.id =id;
        this.name = name;
        this.price = price;
        this.ogName = ogName;
        this.tag = tag;
        this.year = year;
        this.country = country;
        this.slogan = slogan;
        this.genre = genre;
        this.time = time;
        this.posterUrl = posterUrl;
    }

}