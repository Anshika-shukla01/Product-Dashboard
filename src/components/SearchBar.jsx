import { useEffect, useState } from "react";

function SearchBar({ onSearch }) {
    const [value, setValue] = useState("");

    useEffect(() => {
        const timer = setTimeout(() => {
            onSearch(value);
        }, 500);
        return () => clearTimeout(timer);
    }, [value, onSearch]);

    return (
        <input 
        type="text"
         placeholder="Search product by name..."
         value={value}
         onChange={(e) => setValue(e.target.value)}
         style={{
            padding: "8px",
            width: "300px",
            marginBottom: "15px"
         }}
        />
    );
}

export default SearchBar;