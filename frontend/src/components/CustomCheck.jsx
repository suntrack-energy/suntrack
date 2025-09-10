export default function CustomCheck(props) {

    const idInput = props.idInput

    const forLabel = props.forLabel
    const arialLabel = props.arialLabel
    const textLabel = props.textLabel

    return(
        <div>
            <input type="checkbox" id={idInput} className="day" />
            <label htmlFor={forLabel} aria-label={arialLabel}>{textLabel}</label>
        </div>
    )
}