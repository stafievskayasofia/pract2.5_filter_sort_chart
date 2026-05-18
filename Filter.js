import { useState, useEffect } from "react";

function Filter(props) {
    const [filters, setFilters] = useState({});
    
    useEffect(() => {
        if (props.shouldReset) {
            setFilters({});
        }
    }, [props.shouldReset]);
    
    const updateFilter = (field, value) => {
        const newFilters = { ...filters };
        if (value === "" || (Array.isArray(value) && value[0] === "" && value[1] === "")) {
            delete newFilters[field];
        } else {
            newFilters[field] = value;
        }
        setFilters(newFilters);
    };
    
    const applyFilters = (e) => {
        e.preventDefault();
        
        let result = [...props.fullData];
        
        for (const [field, value] of Object.entries(filters)) {
            if (field === "Название" || field === "Тип" || field === "Страна" || field === "Город") {
                result = result.filter(item => 
                    item[field]?.toString().toLowerCase().includes(value.toLowerCase())
                );
            }
            else if (field === "Год" || field === "Высота") {
                const [min, max] = value;
                result = result.filter(item => {
                    const val = item[field];
                    if (val === undefined) return false;
                    if (min !== "" && parseFloat(val) < parseFloat(min)) return false;
                    if (max !== "" && parseFloat(val) > parseFloat(max)) return false;
                    return true;
                });
            }
        }
        
        props.onApplyFilters(result);
    };
    
    const handleReset = () => {
        setFilters({});
        props.onResetAll(); 
    };
    
    return (
        <form onSubmit={applyFilters}>
            <p>
                <label>Название:</label>
                <input type="text" value={filters["Название"] || ""} 
                       onChange={(e) => updateFilter("Название", e.target.value)}/>
            </p>
            <p>
                <label>Тип:</label>
                <input type="text" value={filters["Тип"] || ""} 
                       onChange={(e) => updateFilter("Тип", e.target.value)}/>
            </p>
            <p>
                <label>Страна:</label>
                <input type="text" value={filters["Страна"] || ""} 
                       onChange={(e) => updateFilter("Страна", e.target.value)}/>
            </p>
            <p>
                <label>Город:</label>
                <input type="text" value={filters["Город"] || ""} 
                       onChange={(e) => updateFilter("Город", e.target.value)}/>
            </p>
            <p>
                <label>Год от:</label>
                <input type="number" style={{width: "80px"}} value={filters["Год"]?.[0] || ""} 
                       onChange={(e) => updateFilter("Год", [e.target.value, filters["Год"]?.[1] || ""])}/>
                <label>до:</label>
                <input type="number" style={{width: "80px"}} value={filters["Год"]?.[1] || ""} 
                       onChange={(e) => updateFilter("Год", [filters["Год"]?.[0] || "", e.target.value])}/>
            </p>
            <p>
                <label>Высота от:</label>
                <input type="number" step="0.1" style={{width: "80px"}} value={filters["Высота"]?.[0] || ""} 
                       onChange={(e) => updateFilter("Высота", [e.target.value, filters["Высота"]?.[1] || ""])}/>
                <label>до:</label>
                <input type="number" step="0.1" style={{width: "80px"}} value={filters["Высота"]?.[1] || ""} 
                       onChange={(e) => updateFilter("Высота", [filters["Высота"]?.[0] || "", e.target.value])}/>
            </p>
            <p>
                <button type="submit">Фильтровать</button>
                <button type="button" onClick={handleReset}>Очистить фильтр</button>
            </p>
        </form>
    )
}

export default Filter;