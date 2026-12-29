export default function Card(props) {
    return(
        <article className="card">
           <img
                alt='' 
            /> 
            <p>
                {props.title}
            </p>
        </article>
    );
};