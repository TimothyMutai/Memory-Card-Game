function Card({ item, handleClick }) {
    return (
        <div className="card" onClick={() => handleClick(item.id)}>
            <img src={item.image} alt={item.name} />
            <p>{item.name}</p>
        </div>
    );
}

export default Card;