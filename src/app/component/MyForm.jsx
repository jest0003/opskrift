"use client";
import { useState } from "react";
import Form from "next/form";
import action from "../actionRes";
import { useActionState } from "react";

const MyForm = () => {
const [state, resAction, isPending] = useActionState (action, { message: "",

});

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
    {state && state.message && (
          <div
            className={`mb-4 p-3 rounded-lg text-sm font-medium ${
              state.success
                ? "bg-green-100 text-green-800 border border-green-300"
                : "bg-red-100 text-red-800 border border-red-300"
            }`}
          >
            {state.message}
          </div>
        )}
      <Form
        action={resAction}
        className="flex flex-col gap-4"
      >
        <div>
          <label className="block mb-1">
            Navn på retten:
          </label>
          <input
          name="resname"
          defaultValue={state?.values?.resname || ""}
            type="text"
            className={`w-full border bg-white p-2 rounded ${
    state?.errors?.resname
      ? "border-red-500"
      : "border-gray-300"
  }`}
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

            <button
              type="button"
              onClick={addIngredient}
              className="bg-sky-300 pr-4 pl-4 rounded-full text-3xl font-medium"
              
            > + </button>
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
          name="preptime"
            type="number"
            defaultValue={state?.values?.preptime || ""}
            className={`w-full bg-white border p-2 rounded ${
  state?.errors?.preptime && "border-red-500"
}`}
          />
        </div>
        <div>
          <label
          className="block mb-1">
            Cook time (minutter):
          </label>
          <input
          name="cooktime"
          defaultValue={state?.values?.cooktime || ""}
            type="number"
            className={`w-full bg-white border p-2 rounded ${
  state?.errors?.cooktime && "border-red-500"
}`}
          />
        </div>
        <div>
          <label className="block mb-1">
            Portioner:
          </label>
          <input
          name="portions"
          defaultValue={state?.values?.portions || ""}
            type="number"
            className={`w-full bg-white border p-2 rounded ${
  state?.errors?.portions && "border-red-500"
}`}
          />
        </div>
        <div>
          <label className="block mb-1">
            Sværhedsgrad:
          </label>
          <select name="difficulty"
          className={`w-full bg-white border p-2 rounded ${
  state?.errors?.difficulty && "border-red-500"
}`}
          >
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
          name="cuisine"
            type="text"
            defaultValue={state?.values?.cuisine || ""}
            placeholder="Fx italiensk, mexicansk"
            className={`w-full bg-white border p-2 rounded ${
  state?.errors?.cuisine && "border-red-500"
}`}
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
  name="mealTypes"
  value={type}
  checked={mealTypes.includes(type)}
  onChange={() => handleMealChange(type)}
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
          name="instructions"
          defaultValue={state?.values?.instructions || ""}
            className={`w-full bg-white border p-2 rounded ${
  state?.errors?.instructions && "border-red-500"
}`}
            rows={4}
          />
        </div>


        <input
  type="hidden"
  name="ingredients"
  value={JSON.stringify(ingredients)}
/>
        <button
        type="submit"
        className="bg-sky-800 text-white p-2 rounded mt-2">
          {isPending ? "Submitting..." : "Submit"}
        </button>
      </Form>
    </article>
  );
};

export default MyForm;
