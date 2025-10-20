function CardSection(){
    const categories = ["Skróty" , "Typy" ,  "Bonusy" , "Sportbuzz"]

    return(
        <div className="card-section">
            {categories.map((cat , i) =>(
                <div className="card" key={i}>
                    <h3>{cat}</h3>
                    <ul>
                        <li> Artykuł 1 </li>
                        <li> Artykuł 2 </li>
                        <li> Artykuł 3</li>
                        <li> Artykuł 4</li>

                    </ul>
                    <div className="card-buttons" >
                        <button> Rozwiń</button>
                        <button>Więcej</button>
                    </div>

                </div>
            ))
            }
        </div>
    );
}
export default CardSection;