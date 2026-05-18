import { useState, useEffect } from "react";
import TableHead from './TableHead.js';
import TableBody from './TableBody.js';
import Filter from './Filter.js';
import Sort from "./Sort.js";

function Table(props) { 
    const [activePage, setActivePage] = useState("1");
    const [data, setData] = useState(props.data);
    const [resetFilters, setResetFilters] = useState(false);
    const [resetSorts, setResetSorts] = useState(false);
    
    const applyFilters = (newData) => {
        setData(newData);
        setActivePage("1");
        props.onFilter(newData);
    };
    
    const applySorts = (newData) => {
        setData(newData);
        setActivePage("1");
        props.onFilter(newData);
    };
    
    const resetAll = () => {
        setData(props.data);
        setActivePage("1");
        setResetFilters(true);
        setResetSorts(true);
        props.onFilter(props.data);
    };
    
    useEffect(() => {
        if (resetFilters) {
            setResetFilters(false);
        }
    }, [resetFilters]);
    
    useEffect(() => {
        if (resetSorts) {
            setResetSorts(false);
        }
    }, [resetSorts]);
    
    const totalPages = Math.ceil(data.length / (props.amountRows || 10));
    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    const changeActive = (e) => setActivePage(e.target.textContent);
        
    const headers = Object.keys(props.data[0]);
    
    return (
        <>
            <div className="container">
                <div className="filter">
                    <h4>Фильтры</h4>
                    <Filter fullData={props.data} onApplyFilters={applyFilters} onResetAll={resetAll} shouldReset={resetFilters}/>
                </div>    
                <div className="sort">
                    <Sort data={data} headers={headers} onApplySorts={applySorts} onResetAll={resetAll} shouldReset={resetSorts}/>
                </div>
            </div>
            <table>
                <TableHead head={headers} />
                <TableBody body={data} amountRows={props.amountRows} numPage={activePage} />
            </table>
            <div className="pag">
                {pages.map((item, i) => (
                    <span key={i} className={item == activePage ? "active" : ""} onClick={changeActive}>
                        {item}
                    </span>
                ))}
            </div>
        </>
    )
}

export default Table;