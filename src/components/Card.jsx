export default function Card(props) {

    return(
        <article 
            className="card"
            onClick={props.onCardClick}
            
        >
           <img
                src={props.src}
                alt='' 
            /> 
            <p>
                {props.title}
            </p>
        </article>
    );
};