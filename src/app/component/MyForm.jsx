"use client";
import { useState } from "react";
import Form from "next/form";
import Action from "../actionRes";

const MyForm = () => {
  const [ingredients, setIngredients] = useState(
    [],
  );
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [unit, setUnit] = useState("g");

  const addIngredient = (e) => {
    e.preventDefault();
    if (!name || !amount) return;

    setIngredients([
      ...ingredients,
      { name, amount, unit },
    ]);

    setName("");
    setAmount("");
  };

  const [mealTypes, setMealTypes] = useState([]);

  const handleMealChange = (value) => {
    if (mealTypes.includes(value)) {
      setMealTypes(
        mealTypes.filter(
          (item) => item !== value,
        ),
      );
    } else {
      setMealTypes([...mealTypes, value]);
    }
  };
  return (
    <article className="m-auto max-w-md bg-orange-100 p-6 rounded-2xl">
      <Form
        action={Action}
        className="flex flex-col gap-4"
      >
        <div>
          <label className="block mb-1">
            Navn på retten:
          </label>
          <input
            type="text"
            className="w-full bg-white border p-2 rounded"
          />
        </div>

        {/* INGREDIENTS */}
        <div>
          <label className="block mb-1">
            Ingredienser:
          </label>

          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Ingridiens"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="border bg-white p-2 rounded w-1/3"
            />

            <input
              type="number"
              placeholder="Mængde"
              value={amount}
              onChange={(e) =>
                setAmount(e.target.value)
              }
              className="border bg-white p-2 rounded w-1/3"
            />

            <select
              value={unit}
              onChange={(e) =>
                setUnit(e.target.value)
              }
              className="border bg-white p-2 rounded"
            >
              <option value="g">g</option>
              <option value="kg">kg</option>
              <option value="ml">ml</option>
              <option value="dl">dl</option>
              <option value="stk">stk</option>
            </select>

            <input
              type="submit"
              onClick={addIngredient}
              className="bg-sky-300 pr-4 pl-4 rounded-full text-3xl font-medium"
              value="+"
            />
          </div>

          <ul className="mt-2">
            {ingredients.map((ing, i) => (
              <li key={i}>
                • {ing.amount} {ing.unit}{" "}
                {ing.name}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <label className="block mb-1">
            Prep time (minutter):
          </label>
          <input
            type="number"
            className="w-full bg-white border p-2 rounded"
          />
        </div>
        <div>
          <label className="block mb-1">
            Cook time (minutter):
          </label>
          <input
            type="number"
            className="w-full bg-white border p-2 rounded"
          />
        </div>
        <div>
          <label className="block mb-1">
            Portioner:
          </label>
          <input
            type="number"
            className="w-full bg-white border p-2 rounded"
          />
        </div>
        <div>
          <label className="block mb-1">
            Sværhedsgrad:
          </label>
          <select className="w-full bg-white border p-2 rounded">
            <option>Let</option>
            <option>Mellem</option>
            <option>Svær</option>
          </select>
        </div>

        <div>
          <label className="block mb-1">
            Cuisine:
          </label>
          <input
            type="text"
            className="w-full bg-white border p-2 rounded"
            placeholder="Fx italiensk, mexicansk"
          />
        </div>
        <div>
          <label className="block mb-1">
            Måltidstype:
          </label>

          <div className="flex flex-col gap-2">
            {[
              "Morgenmad",
              "Frokost",
              "Aftensmad",
              "Dessert",
              "Vegetarisk",
            ].map((type) => (
              <label
                key={type}
                className="flex items-center gap-2"
              >
                <input
                  type="checkbox"
                  checked={mealTypes.includes(
                    type,
                  )}
                  onChange={() =>
                    handleMealChange(type)
                  }
                />
                {type}
              </label>
            ))}
          </div>
        </div>
        <div>
          <label className="block mb-1">
            Instruktioner:
          </label>
          <textarea
            className="w-full bg-white border p-2 rounded"
            rows={4}
          />
        </div>

        <button className="bg-sky-800 text-white p-2 rounded mt-2">
          Opret opskrift
        </button>
      </Form>
    </article>
  );
};

export default MyForm;
