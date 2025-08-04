import React, { useEffect, useState, useTransition } from "react";
import { getCountryData } from "../api/postApi";
import Loader from "../components/UI/Loader";
import CountryCard from "../components/UI/CountryCard";
import SearchFilter from "../components/UI/SearchFilter";

const Country = () => {
  const [isPending, startTransition] = useTransition();
  const [coutries, setCountries] = useState([]);

  const [search, setSearch] = useState();
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    startTransition(async () => {
      const res = await getCountryData();
      setCountries(res.data);
      console.log(res.data);
    });
  }, []);

  if (isPending) return <Loader />;

  const searchCountries = (country) => {
    if (search) {
      return country.name.common.toLowerCase().includes(search.toLowerCase());
    }

    return country;
  };

  const filterRegionCountry = (country) => {
    if (filter === "all") return country;
    return country.region === filter;
  };
  const filterCountries = coutries.filter(
    (country) => searchCountries(country) && filterRegionCountry(country)
  );

  return (
    <section className="country-section">
      <SearchFilter
        search={search}
        setSearch={setSearch}
        filter={filter}
        setFilter={setFilter}
        coutries={coutries}
        setCountries={setCountries}
      />
      <ul className="grid grid-four-cols">
        {filterCountries.map((country, index) => {
          return <CountryCard key={index} country={country} />;
        })}
      </ul>
    </section>
  );
};

export default Country;
