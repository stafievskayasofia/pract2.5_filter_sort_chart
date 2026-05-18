import * as d3 from "d3";
import { useState } from "react";
import ChartDraw from './ChartDraw.js';

const createArrGraph = (data, key) => {   
    const groupObj = d3.group(data, d => d[key]);
    let arrGraph = [];
    let sortedKeys = Array.from(groupObj.keys());
    if (key === "Год") {
        sortedKeys.sort((a, b) => a - b);
    } 
    for(let entry of sortedKeys) {
        let minMax = d3.extent(groupObj.get(entry).map(d => d['Стоимость']));
        arrGraph.push({labelX: entry, values: minMax});
    }
    return arrGraph;
}

const Chart = (props) => {
    const [ox, setOx] = useState("Страна");
    const [oy, setOy] = useState([true, false]);
    const [chartType, setChartType] = useState("scatter");
    const [oyError, setOyError] = useState(false);

    const handleSubmit = (event) => {        
        event.preventDefault();
        
        const isOySelected = event.target["oy"][0].checked || event.target["oy"][1].checked;
        
        if (!isOySelected) {
            setOyError(true);
        } else {
            setOyError(false);
        }
        
        setOx(event.target["ox"].value); 
        setOy([event.target["oy"][0].checked, event.target["oy"][1].checked]);
        setChartType(event.target["chartType"].value);
    }
    
    const handleOyChange = () => {
        setOyError(false);
    }

    const graphData = (oy[0] || oy[1]) ? createArrGraph(props.data, ox) : [];
    
    return (
        <>
            <h4>Визуализация</h4>
            <form onSubmit={handleSubmit}>
                <p> Значение по оси OX: </p>
                <div>
                    <input type="radio" name="ox" value="Страна" defaultChecked={ ox === "Страна" }/>
                    Страна
                    <br/>		
                    <input type="radio" name="ox" value="Год" />
                    Год
                </div>

                <p style={{ color: oyError ? 'red' : 'black' }}> Значение по оси OY </p>
                <div>
                    <input type="checkbox" name="oy" defaultChecked={ oy[0] === true } onChange={handleOyChange} />
                    Максимальная стоимость <br/>
                    <input type="checkbox" name="oy" defaultChecked={ oy[1] === true } onChange={handleOyChange} />
                    Минимальная стоимость
                </div>

                <p> Тип диаграммы: </p>
                <div>
                    <select name="chartType" defaultValue="scatter">
                        <option value="scatter">Точечная диаграмма</option>
                        <option value="bar">Гистограмма</option>
                    </select>
                </div>

                <p>  
                    <button type="submit">Построить </button>
                </p>
            </form>   
            <ChartDraw data={graphData} oy={oy} chartType={chartType}/>     
        </>
    )
}

export default Chart;