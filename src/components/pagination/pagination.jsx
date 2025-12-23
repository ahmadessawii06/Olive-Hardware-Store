import Pagination from "@mui/material/Pagination";
import Stack from "@mui/material/Stack";

function PaginationUI({ totalItems, itemsPerPage, currentPage, onPageChange }) {
  const totalPages = Math.ceil(totalItems / itemsPerPage);

  if (totalPages <= 1) return null;

  const handleChange = (event, value) => {
    onPageChange(value);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <Stack alignItems="center" sx={{ py: 4 }}>
      <Pagination
        count={totalPages}
        page={currentPage}
        onChange={handleChange}
        siblingCount={1}
        boundaryCount={1}
        shape="rounded"
        sx={{
          "& .MuiPaginationItem-root": {
            minWidth: 44,
            height: 44,
            fontSize: "15px",
            fontWeight: 600,
            borderRadius: "10px",
            border: "2px solid #e5e7eb",
            color: "#374151",
            transition: "all 0.25s ease",
          },

          "& .MuiPaginationItem-root:hover": {
            backgroundColor: "#f9fafb",
            borderColor: "#7c8b5f",
            color: "#7c8b5f",
            transform: "translateY(-2px)",
          },

          "& .Mui-selected": {
            background: "linear-gradient(135deg, #7c8b5f, #8a9a6d) !important",
            color: "#fff",
            borderColor: "#7c8b5f",
            boxShadow: "0 4px 12px rgba(124,139,95,0.3)",
            transform: "scale(1.08)",
          },

          "& .Mui-selected:hover": {
            background: "linear-gradient(135deg, #5d6b47, #6b7a52) !important",
          },

          "& .MuiPaginationItem-previousNext": {
            paddingInline: "14px",
            fontWeight: 600,
          },

          "& .Mui-disabled": {
            opacity: 0.5,
          },
        }}
      />
    </Stack>
  );
}

export default PaginationUI;
