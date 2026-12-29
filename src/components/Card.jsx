export default function Card(props) {

    return(
        <article className="card">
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