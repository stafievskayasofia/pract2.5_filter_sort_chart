import * as d3 from "d3";
import { useEffect, useMemo, useRef, useState } from "react";

const ChartDraw = (props) => {
	const chartRef = useRef(null);

	
	const [width, setWidth] = useState(0);
	const [height, setHeight] = useState(0);

	// заносим в состояния ширину и высоту svg-элемента
	useEffect(() => {
        const svg = d3.select(chartRef.current);      
        setWidth(parseFloat(svg.style('width')));
		setHeight(parseFloat(svg.style('height')));
    }); 
	// задаем отступы в svg-элементе
	const  margin = {
		top:10, 
		bottom:60, 
		left:40, 
		right:10
	};
		
	// вычисляем ширину и высоту области для вывода графиков
    const boundsWidth = width -  margin.left - margin.right;
    const boundsHeight = height - margin.top - margin.bottom;

	
	let allValues = [];
	if (props.oy[0]) {
		allValues = allValues.concat(props.data.map(d => d.values[1]));
	}
	if (props.oy[1]) {
		allValues = allValues.concat(props.data.map(d => d.values[0]));
	}
	let [min, max] = d3.extent(allValues);
	
		
	// формируем шкалы для осей
    const scaleX = useMemo(() => {
        return d3
            .scaleBand()
            .domain(props.data.map(d => d.labelX))
            .range([0,boundsWidth])
            .padding(0.3)
    }, [props.data, boundsWidth]);
  
    const scaleY = useMemo(() => {
        return d3
            .scaleLinear()
            .domain([min * 0.85, max * 1.1 ])
            .range([boundsHeight, 0])
    }, [boundsHeight, min, max]);

    	
	useEffect(() => {
        const svg = d3.select(chartRef.current);
        svg.selectAll("*").remove();
        
        // рисуем оси
        const xAxis = d3.axisBottom(scaleX);     
        svg .append("g")
            .attr("transform", `translate(${margin.left}, ${height - margin.bottom})`)
            .call(xAxis)
            .selectAll("text") 
            .style("text-anchor", "end")
            .attr("dx", "-.8em")
            .attr("dy", ".15em")
            .attr("transform", d => "rotate(-30)");

        const yAxis = d3.axisLeft(scaleY);
        svg .append("g")
            .attr("transform", `translate(${margin.left}, ${margin.top})`)
            .call(yAxis);
        
        let barWidth = scaleX.bandwidth();
        if (props.oy[0] && props.oy[1]) {
            barWidth = scaleX.bandwidth() / 2;
        }
        
        if (props.oy[0]) {
            if (props.chartType === "scatter") {
                svg.selectAll(".dot-max")
                    .data(props.data)
                    .enter()
                    .append("circle")
                    .attr("r", 5)
                    .attr("cx", d => {
                        if (props.oy[0] && props.oy[1]) {
                            return scaleX(d.labelX) + scaleX.bandwidth() / 2 + barWidth / 2;
                        } else {
                            return scaleX(d.labelX) + scaleX.bandwidth() / 2;
                        }
                    })
                    .attr("cy", d => scaleY(d.values[1]))
                    .attr("transform", `translate(${margin.left}, ${margin.top})`)
                    .style("fill", "red");
            } else if (props.chartType === "bar") {
                svg.selectAll(".bar-max")
                    .data(props.data)
                    .enter()
                    .append("rect")
                    .attr("x", d => {
                        if (props.oy[0] && props.oy[1]) {
                            return scaleX(d.labelX) + barWidth;
                        } else {
                            return scaleX(d.labelX) + (scaleX.bandwidth() - barWidth) / 2;
                        }
                    })
                    .attr("y", d => scaleY(d.values[1]))
                    .attr("width", barWidth)
                    .attr("height", d => boundsHeight - scaleY(d.values[1]))
                    .attr("transform", `translate(${margin.left}, ${margin.top})`)
                    .style("fill", "red");
            }
        }
        
        if (props.oy[1]) {
            if (props.chartType === "scatter") {
                svg.selectAll(".dot-min")
                    .data(props.data)
                    .enter()
                    .append("circle")
                    .attr("r", 5)
                    .attr("cx", d => {
                        if (props.oy[0] && props.oy[1]) {
                            return scaleX(d.labelX) + scaleX.bandwidth() / 2 - barWidth / 2;
                        } else {
                            return scaleX(d.labelX) + scaleX.bandwidth() / 2;
                        }
                    })
                    .attr("cy", d => scaleY(d.values[0]))
                    .attr("transform", `translate(${margin.left}, ${margin.top})`)
                    .style("fill", "blue");
            } else if (props.chartType === "bar") {
                svg.selectAll(".bar-min")
                    .data(props.data)
                    .enter()
                    .append("rect")
                    .attr("x", d => {
                        if (props.oy[0] && props.oy[1]) {
                            return scaleX(d.labelX);
                        } else {
                            return scaleX(d.labelX) + (scaleX.bandwidth() - barWidth) / 2;
                        }
                    })
                    .attr("y", d => scaleY(d.values[0]))
                    .attr("width", barWidth)
                    .attr("height", d => boundsHeight - scaleY(d.values[0]))
                    .attr("transform", `translate(${margin.left}, ${margin.top})`)
                    .style("fill", "blue");
            }
        }

    }, [scaleX, scaleY, props.data, props.oy, props.chartType]); 

    return (
      <svg ref={ chartRef }>  </svg>
	)
}

export default ChartDraw;