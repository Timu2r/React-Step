import React, { useMemo, useState } from "react";
import Button from "../../UI/Button/Button";

const List = ({ items }) => {
  const [query, setQuery] = useState("");

  const [sortOrder, setSortOrder] = useState("asc");
  const [sortBy, setSortBy] = useState("price");

  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [isCaseSensitive, setIsCaseSensitive] = useState(false);

  const visible = useMemo(() => {
    const filtered = items
      .filter((i) => {
        if (isCaseSensitive) {
          return i.title.startsWith(query);
        }
        return i.title.toLowerCase().startsWith(query.toLowerCase());
      })
      .filter((i) => {
        if (minPrice && i.price < Number(minPrice)) {
          return false;
        }
        if (maxPrice && i.price > Number(maxPrice)) {
          return false;
        }
        return true;
      });

    return [...filtered].sort((a, b) => {
      if (sortBy === "price") {
        return sortOrder === "asc" ? a.price - b.price : b.price - a.price;
      } else {
        return sortOrder === "asc"
          ? a.title.localeCompare(b.title)
          : b.title.localeCompare(a.title);
      }
    });
  }, [items, minPrice, maxPrice, sortOrder, sortBy, query, isCaseSensitive]);

  return (
    <div>
      <h2>Список товаров</h2>

      <input
        placeholder="Название товара..."
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <label>
        <input
          type="checkbox"
          checked={isCaseSensitive}
          onChange={(e) => setIsCaseSensitive(e.target.checked)}
        />
        Учитывать регистр
      </label>
      <div style={{ display: "flex", gap: "10px", margin: "10px 0" }}>
        <input
          placeholder="Мин цена"
          type="number"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />
        <input
          placeholder="Макс цена"
          type="number"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
      </div>
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <Button
          onClick={() => {
            setSortBy("price");
            setSortOrder((s) => (s === "asc" ? "desc" : "asc"));
          }}
        >
          Сортировать по цене{" "}
          {sortBy === "price" ? (sortOrder === "asc" ? "↑" : "↓") : ""}
        </Button>

        <Button
          onClick={() => {
            setSortBy("title");
            setSortOrder((s) => (s === "asc" ? "desc" : "asc"));
          }}
        >
          Сортировать по имени{" "}
          {sortBy === "title" ? (sortOrder === "asc" ? "A-Z" : "Z-A") : ""}
        </Button>
      </div>

      <hr />
      <ul>
        {visible.length == 0 ? (
          <p>Элементов нет</p>
        ) : (
          visible.map((item) => (
            <li key={item.id}>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <p>{item.price}</p>
              <hr />
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default List;
