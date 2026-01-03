function Pagination({ currentPage, totalPages, onPageChange }) {
    return (
        <div style={{ marginTop: "20px", textAlign: "center" }}>
            <button 
            disabled={currentPage === 1}
            onClick={() => onPageChange(currentPage - 1)}
            style={{ marginRight: "10px" }}
            >
                Prev
            </button>

            {Array.from({ length: totalPages }, (_, i) => (
                <button
                key={i + 1}
                onClick={() => onPageChange(i + 1)}
                style={{ 
                    margin: "0 5px",
                    forntWeight: currentPage === i + 1 ? "bold" : "normal"

                }}
                >
                    {i + 1}
                </button>
            ))}

            <button
            disabled={currentPage === totalPages}
            onClick={() => onPageChange(currentPage + 1 )}
            >
                Next
            </button>
        </div>
    );
}

export default Pagination;