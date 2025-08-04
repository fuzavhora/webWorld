import React, {
  startTransition,
  useEffect,
  useState,
  useTransition,
} from "react";
import { NavLink, useParams } from "react-router-dom";
import Loader from "../UI/Loader";
import { getIndCountryData } from "../../api/postApi";

const CountryDetails = () => {
  const params = useParams();

  const [isPending, startTransition] = useTransition();
  const [country, setCountries] = useState({});

  useEffect(() => {
    startTransition(async () => {
      console.log(isPending);
      const res = await getIndCountryData(params.id);
      setCountries(res.data[0]);
      console.log(res.data[0]);
    });
  }, []);

  if (isPending || Object.keys(country).length == 0) return <Loader />;

  console.log(country);

  return (
    <section className="card country-details-card container">
      <div className="container-card bg-white-box">
        <div className="country-image grid grid-two-cols">
          <img src={country.flags.svg} alt={country.flags.alt} />
          <div className="country-content">
            <p className="card-title">{country.name.official}</p>

            <div className="infoContainer">
              <p>
                <span className="card-description">Native Names:</span>
                {Object.keys(country.name.nativeName)
                  .map((key) => country.name.nativeName[key].common)
                  .join(", ")}
              </p>

              <p>
                <span className="card-description">Population:</span>
                {country.population.toLocaleString()}
              </p>

              <p>
                <span className="card-description">Region:</span>
                {country.region}
              </p>

              <p>
                <span className="card-description">Subregion:</span>
                {country.subregion}
              </p>

              <p>
                <span className="card-description">Capital:</span>
                {country.capital.map((capital) => capital).join(", ")}
              </p>

              <p>
                <span className="card-description">Currencies:</span>
                {Object.keys(country.currencies).map(
                  (key) => country.currencies[key].name
                )}
              </p>

              <p>
                <span className="card-description">Languages:</span>
                {Object.keys(country.languages)
                  .map((key) => country.languages[key])
                  .join(", ")}
              </p>
            </div>
            <NavLink to={"/country"}>
              <button>Go BAck</button>
            </NavLink>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CountryDetails;
