import { memo, useCallback, useEffect, useMemo, useState } from "react";

const formatPokemonName = (name) => {
  if (!name) {
    return "";
  }

  return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
};

const getPokemonIdFromUrl = (url) => {
  const match = url?.match(/\/pokemon\/(\d+)\//);
  return match ? match[1] : null;
};

const getPokemonPreviewImage = (url) => {
  const id = getPokemonIdFromUrl(url);

  if (!id) {
    return null;
  }

  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
};

const PokemonDetails = memo(function PokemonDetails({
  pokemon,
  image,
  types,
  moves,
  onClose,
  loading,
}) {
  return (
    <div className="pokemon-details-overlay">
      <div className="pokemon-details-card">
        <button
          type="button"
          className="pokemon-details-close"
          onClick={onClose}
        >
          X
        </button>

        {loading ? (
          <p className="pokemon-details-loading">Cargando detalles...</p>
        ) : (
          <>
            {image && (
              <div className="pokemon-details-image">
                <img src={image} alt={formatPokemonName(pokemon)} />
              </div>
            )}

            <h2 className="pokemon-details-name">
              {formatPokemonName(pokemon)}
            </h2>

            {types && types.length > 0 && (
              <div className="pokemon-types">
                <strong>Tipos:</strong>
                <div className="pokemon-types-list">
                  {types.map((type) => (
                    <span
                      key={type}
                      className={`pokemon-type pokemon-type-${type}`}
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {moves && moves.length > 0 && (
              <div className="pokemon-moves">
                <strong>Movimientos (primeros 8):</strong>
                <ul className="pokemon-moves-list">
                  {moves.slice(0, 8).map((move, idx) => (
                    <li key={idx}>{move}</li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
});

const PokemonCard = memo(function PokemonCard({ pokemon, image, onSelect }) {
  return (
    <button
      className="pokemon-card"
      type="button"
      onClick={() => onSelect(pokemon.name)}
    >
      {image && (
        <img className="pokemon-card-image" src={image} alt={pokemon.name} />
      )}
      <strong>{formatPokemonName(pokemon.name)}</strong>
      <span>Ver detalle</span>
    </button>
  );
});

const PokemonHooksDemo = ({ onBack }) => {
  const [pokemons, setPokemons] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [pokemonDetails, setPokemonDetails] = useState(null);
  const [detailsLoading, setDetailsLoading] = useState(false);

  useEffect(() => {
    const fetchPokemons = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch("https://pokeapi.co/api/v2/pokemon?limit=150");

        if (!res.ok) {
          throw new Error("No se pudieron cargar los Pokemon");
        }

        const data = await res.json();
        setPokemons(data.results);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error inesperado");
      } finally {
        setLoading(false);
      }
    };

    fetchPokemons();
  }, []);

  useEffect(() => {
    if (!selectedPokemon) {
      setPokemonDetails(null);
      return;
    }

    const fetchPokemonDetails = async () => {
      setDetailsLoading(true);

      try {
        const res = await fetch(
          `https://pokeapi.co/api/v2/pokemon/${selectedPokemon}`,
        );

        if (!res.ok) {
          throw new Error("No se pudieron cargar los detalles");
        }

        const data = await res.json();
        const image = data.sprites?.front_default;
        const types = data.types?.map((t) => t.type.name) || [];
        const moves = data.moves?.map((m) => m.move.name) || [];

        setPokemonDetails({
          image,
          types,
          moves,
        });
      } catch {
        setPokemonDetails({
          image: null,
          types: [],
          moves: [],
        });
      } finally {
        setDetailsLoading(false);
      }
    };

    fetchPokemonDetails();
  }, [selectedPokemon]);

  const filteredPokemons = useMemo(() => {
    const normalizedSearch = search.toLowerCase().trim();

    if (!normalizedSearch) {
      return pokemons;
    }

    return pokemons.filter((pokemon) =>
      pokemon.name.includes(normalizedSearch),
    );
  }, [pokemons, search]);

  const pokemonNames = useMemo(() => {
    return filteredPokemons.map((pokemon) => pokemon.name);
  }, [filteredPokemons]);

  const pokemonsWithPreview = useMemo(() => {
    return filteredPokemons.map((pokemon) => ({
      ...pokemon,
      previewImage: getPokemonPreviewImage(pokemon.url),
    }));
  }, [filteredPokemons]);

  const memoizedMoves = useMemo(() => {
    return pokemonDetails?.moves || [];
  }, [pokemonDetails?.moves]);

  const handleSearchChange = useCallback((event) => {
    setSearch(event.target.value);
  }, []);

  const handleSelectPokemon = useCallback((name) => {
    setSelectedPokemon(name);
  }, []);

  const clearSelection = useCallback(() => {
    setSelectedPokemon(null);
  }, []);

  return (
    <section className="pokemon-demo">
      <header className="pokemon-demo-header">
        <div className="pokemon-demo-actions">
          <button type="button" className="btn btn-secondary" onClick={onBack}>
            Volver a notas
          </button>
        </div>
        <h2>PokeAPI Demo</h2>
        <p>
          <strong>useMemo</strong> para filtrar y derivar datos, {" "}
          <strong>useCallback</strong> para handlers estables y {" "}
          <strong>memo</strong> para evitar renders innecesarios.
        </p>
      </header>

      <input
        className="pokemon-search"
        type="text"
        placeholder="Buscar Pokemon..."
        value={search}
        onChange={handleSearchChange}
      />

      {selectedPokemon && pokemonDetails && (
        <PokemonDetails
          pokemon={selectedPokemon}
          image={pokemonDetails.image}
          types={pokemonDetails.types}
          moves={memoizedMoves}
          loading={detailsLoading}
          onClose={clearSelection}
        />
      )}

      {loading && <p>Cargando Pokemon...</p>}

      {error && <p className="error-msg">{error}</p>}

      {!loading && !error && (
        <>
          <p className="pokemon-count">Resultados: {pokemonNames.length}</p>
          <div className="pokemon-grid">
            {pokemonsWithPreview.map((pokemon) => (
              <PokemonCard
                key={pokemon.name}
                pokemon={pokemon}
                image={pokemon.previewImage}
                onSelect={handleSelectPokemon}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
};

export default PokemonHooksDemo;