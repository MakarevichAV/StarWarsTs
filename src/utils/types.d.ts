export interface SWContextValue {
    // page: string,
    // changePage: (page: string) => void,
    heroName: string;
    setHeroName: (name: string) => void;
}

export interface Hero {
    name: string;
    img: string;
    url: string;
}

export interface Heroes {
    luke: Hero;
    c3po: Hero;
    r2d2: Hero;
    leia: Hero;
    obi_wan: Hero;
    chewbacca: Hero;
    han_solo: Hero;
    yoda: Hero;
    ewok: Hero;
    falcon: Hero;
}