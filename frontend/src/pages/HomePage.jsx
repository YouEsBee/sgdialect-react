export default function HomePage() {
    const BASE_URL = import.meta.env.BASE_URL;

    return (
        <>
        <div className="main home">
            <picture>
                <source srcSet={BASE_URL + "images/SG_dark.png"} media="(prefers-color-scheme: dark)"/>
                <img src={BASE_URL + "images/SG_light.png"} alt="Singapore map" className="home-map-img"/>
            </picture>
            <p className="home-start">🏁 START</p>
            <p className="home-E">Items & Weather</p>
            <p className="home-S">Animals & Body</p>
            <p className="home-W">Greetings</p>
            <p className="home-N">Descriptions</p>
            <button className="btn-lesson one container-theme text-theme">1</button>
            <button className="btn-lesson two container-theme text-theme">2</button>
            <button className="btn-lesson three container-theme text-theme">3</button>
        </div>
        </>
        
    );
};