export default function Control(props) {
    const textLabel = props.label
    
    const type = props.type
    const placeholder = props.placeholder
    const name = props.name
    const id = props.id

    const set = props.set
    const value = props.value

    return(
        <div className='mt-5 grid gap-1 items-center'>
            <label className="text-white ms-5 text-md">{textLabel}</label>
            <input className='background2 text-white rounded-full h-15 w-125 p-2 pl-5'
            type={type} placeholder={placeholder} name={name} id={id}
            onChange={(e) => set(e.target.value)} value={value}/>
        </div>
    )
}