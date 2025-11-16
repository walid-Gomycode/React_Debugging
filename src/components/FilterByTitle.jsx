import React from "react";
import { Form } from "react-bootstrap";

function FilterByTitle({ searchTitle, setSearchTitle }) {
  return (
    <div style={{width:"50%", margin:"20px auto"}}>
      <Form.Control
        type="text"
        placeholder="Search movie by title..."
        value={searchTitle}
        onChange={(e) => setSearchTitle(e.target.value)}
      />
    </div>
  );
}

export default FilterByTitle;
