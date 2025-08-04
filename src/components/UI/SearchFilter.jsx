import React from "react";

const SearchFilter = ({
  search,
  setSearch,
  filter,
  setFilter,
  coutries,
  setCountries,
}) => {
  const handleInputChange = (event) => {
    event.preventDefault();
    setSearch(event.target.value);
  };
  const handleSelectChange = (event) => {
    event.preventDefault();
    setFilter(event.target.value);
  };

  const sortCountries = (value) => {
    const sortCountry = [...coutries].sort((a, b) => {
      return value === "asc"
        ? a.name.common.localeCompare(b.name.common)
        : b.name.common.localeCompare(a.name.common);
    });

    setCountries(sortCountry);
  };
  return (
    <section className="section-searchFilter container">
      <input
        type="text"
        placeholder="search"
        value={search}
        onChange={handleInputChange}
      />

      <div className="order-box">
        <button value="asc" onClick={() => sortCountries("asc")}>
          Asc
        </button>
        <button value="dsc" onClick={() => sortCountries("dsc")}>
          dsc
        </button>
      </div>

      <div>
        <select
          name=""
          className="select-section"
          id=""
          value={filter}
          onChange={handleSelectChange}
        >
          <option value="all">All</option>
          <option value="Africa">Africa</option>
          {/* <option value="America">America</option>   */}
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>
    </section>
  );
};

export default SearchFilter;
