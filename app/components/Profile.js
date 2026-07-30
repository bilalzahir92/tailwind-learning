export default function profile(props) {
    return(
        <div>
            <h2>{props.name}</h2>
            <p>{props.role}</p>
        </div>
    );
}