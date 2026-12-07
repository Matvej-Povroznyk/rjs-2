const Button = function ({ onButtonClick }) {
    return <button onClick={() => onButtonClick("Button clicked!")}>Click me</button>
}

export default Button;
