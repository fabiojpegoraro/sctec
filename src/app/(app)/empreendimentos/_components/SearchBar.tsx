"use client";

import { Box, Button, TextField } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import SortMenu from "./SortMenu";

interface SearchBarProps {
  isAdmin: boolean;
  empreendimentosSearch: string;
  setEmpreendimentosSearch: (search: string) => void;
  sortType: "asc" | "desc";
  setSortType: (sort: "asc" | "desc") => void;
  onCreateEmpreendimento: () => void;
}

const SearchBar = ({
  isAdmin,
  empreendimentosSearch,
  setEmpreendimentosSearch,
  sortType,
  setSortType,
  onCreateEmpreendimento,
}: SearchBarProps) => {
  return (
    <Box
      component="header"
      sx={{
        display: "flex",
        flexDirection: { xs: "column", lg: "row" },
        justifyContent: { xs: "flex-start", lg: "space-between" },
        alignItems: "center",
        margin: "2rem",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexDirection: "row",
          justifyContent: "flex-start",
          alignItems: "center",
          gap: "1rem",
          width: { xs: "100%", lg: "50%" },
        }}
      >
        <TextField
          label="Nome"
          variant="outlined"
          data-testid="search-input"
          size="small"
          sx={{ width: { xs: "100%", lg: "50%" } }}
          slotProps={{ input: { endAdornment: <SearchIcon /> } }}
          value={empreendimentosSearch}
          onChange={(e) => setEmpreendimentosSearch(e.target.value)}
        />
        <SortMenu sortType={sortType} setSortType={setSortType} />
      </Box>
      <Box
        sx={{
          display: isAdmin ? "block" : "none",
          marginTop: { xs: "1rem", lg: "0" },
          width: { xs: "100%", lg: "auto" },
        }}
      >
        <Button
          variant="contained"
          color="primary"
          onClick={onCreateEmpreendimento}
          data-testid="create-empreendimento-button"
        >
          Cadastrar Empreendimento
        </Button>
      </Box>
    </Box>
  );
};

export default SearchBar;
