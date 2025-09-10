import CustomCheck from '../components/CustomCheck.jsx'

export default function Card(props) {
    const title = props.title
    const time = props.time
    const economy = props.economy

    return(
        <div className='background1 p-10 w-180 rounded-md mb-5'>
            <div className="flex justify-between items-center">
                <h1 className="title3">{title}</h1>
                <p className="text3">{time}</p>
            </div>

            <div className="flex items-center justify-between mt-5 mb-5">
                <span className="text1">Usar tarefa:</span>
                <label className="toggle">
                    <input type="checkbox" />
                    <span className="track"><span className="thumb"></span></span>
                </label>
            </div>

            <p className="text1 mt-1">Economiza: <span className="text2">{economy} KW</span></p>
            <fieldset className="daypicker mt-5 mb-5">
                <span className='text1'>Dias:</span>

                <CustomCheck idInput={'seg'} forLabel={'seg'} arialLabel={'Segunda'} textLabel={'S'} />
                <CustomCheck idInput={'ter'} forLabel={'ter'} arialLabel={'Terça'} textLabel={'T'} />
                <CustomCheck idInput={'qua'} forLabel={'qua'} arialLabel={'Quarta'} textLabel={'Q'} />
                <CustomCheck idInput={'qui'} forLabel={'qui'} arialLabel={'Quinta'} textLabel={'Q'} />
                <CustomCheck idInput={'sex'} forLabel={'sex'} arialLabel={'Sexta'} textLabel={'S'} />
                <CustomCheck idInput={'sab'} forLabel={'sab'} arialLabel={'Sábado'} textLabel={'S'} />
                <CustomCheck idInput={'dom'} forLabel={'dom'} arialLabel={'Domingo'} textLabel={'D'} />

            </fieldset>
            <a href='#' className='mt-10 flex justify-center items-center p-5 background2 rounded-md text-white'>
                Editar tarefa
            </a>
        </div>
    )
}