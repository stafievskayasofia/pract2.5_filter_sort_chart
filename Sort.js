import { useState, useEffect } from "react";

function Sort(props) {
    const [sortRules, setSortRules] = useState([
        { field: "", descending: false },
        { field: "", descending: false },
        { field: "", descending: false }
    ]);
    
    useEffect(() => {
        if (props.shouldReset) {
            setSortRules([
                { field: "", descending: false },
                { field: "", descending: false },
                { field: "", descending: false }
            ]);
        }
    }, [props.shouldReset]);
    
    const applySorting = (data) => {
        const activeRules = sortRules.filter(rule => rule.field !== "");
        if (!data?.length || activeRules.length === 0) return data;
        
        const result = [...data];
        result.sort((a, b) => {
            for (let rule of activeRules) {
                let aVal = a[rule.field];
                let bVal = b[rule.field];
                
                if (rule.field === "Год" || rule.field === "Высота") {
                    aVal = aVal === '-' ? -Infinity : Number(aVal);
                    bVal = bVal === '-' ? -Infinity : Number(bVal);
                } else if (typeof aVal === 'string') {
                    aVal = aVal.toLowerCase();
                    bVal = bVal.toLowerCase();
                }
                
                if (aVal < bVal) return rule.descending ? 1 : -1;
                if (aVal > bVal) return rule.descending ? -1 : 1;
            }
            return 0;
        });
        return result;
    };
    
    const isSelectDisabled = (index) => {
        if (index === 0) return false;
        return sortRules[index - 1].field === "";
    };
    
    const getAvailableFields = (currentIndex) => {
        const selectedFields = sortRules
            .filter((_, index) => index !== currentIndex)
            .map(rule => rule.field)
            .filter(field => field !== "");
        
        return props.headers.filter(header => !selectedFields.includes(header));
    };
    
    const handleFieldChange = (index, value) => {
        const newRules = [...sortRules];
        newRules[index].field = value;
        
        if (value === "") {
            for (let i = index + 1; i < newRules.length; i++) {
                newRules[i] = { field: "", descending: false };
            }
        }
        
        setSortRules(newRules);
    };
    
    const handleSort = (e) => {
        e.preventDefault();
        const sorted = applySorting(props.data);
        props.onApplySorts(sorted);
    };
    
    const handleReset = () => {
        setSortRules([
            { field: "", descending: false },
            { field: "", descending: false },
            { field: "", descending: false }
        ]);
        props.onResetAll(); 
    };
    
    return (
        <form onSubmit={handleSort}>
            <p><strong>Сортировать по</strong></p>
            
            {[0, 1, 2].map(index => (
                <p key={index}>
                    <select 
                        value={sortRules[index].field}
                        onChange={(e) => handleFieldChange(index, e.target.value)}
                        disabled={isSelectDisabled(index)}
                    >
                        <option value="">Нет</option>
                        {!isSelectDisabled(index) && getAvailableFields(index).map(header => (
                            <option key={header} value={header}>{header}</option>
                        ))}
                    </select>
                    по убыванию?
                    <input 
                        type="checkbox"
                        checked={sortRules[index].descending}
                        onChange={(e) => {
                            const newRules = [...sortRules];
                            newRules[index].descending = e.target.checked;
                            setSortRules(newRules);
                        }}
                        disabled={sortRules[index].field === ""}
                    />
                </p>
            ))}
            
            <p>
                <button type="submit">Сортировать</button>
                <button type="button" onClick={handleReset}>Сбросить сортировку</button>
            </p>
        </form>
    )
}

export default Sort;