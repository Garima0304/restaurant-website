import react from 'react';
import jsonData from '../restApi.json';
const Menu = () => {
     const dishes = jsonData?.data?.dishes;
    return (
        <>
        <section className="menu" id="menu">
            <div className="container">
                <div className="heading_section">
                    <h1 className="heading">POPULAR DISHES</h1>
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Nobis facilis necessitatibus soluta in dolorem quas 
                    perferendis maxime aut, quibusdam non possimus? Eum quia praesentium ad minus distinctio! Dignissimos,
                     eum officia.</p>
                </div>
            <div className="dishes_container">
               {
               dishes?.map((element) => (
                        <div className="card" key={element.id}>
                            <img src={element.image} alt={element.title} />
                            <h1>{element.title}</h1>
                            <button>{element.category}</button>
                        </div>
                    ))
               } 
            </div>
            </div>
        </section>
        </>
    );
};
export default Menu;