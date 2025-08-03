import React from "react";
import { TextField } from "@mui/material";

function Search({ onSearchChange }) {
  const handleInput = (event) => {
    onSearchChange(event.target.value);
  };

  return (
    <div style={{ margin: "20px" }}>
      <TextField
        id="search"
        label="Search Products"
        variant="standard"
        onChange={handleInput}
        fullWidth
      />
    </div>
  );
}

export default Search;
