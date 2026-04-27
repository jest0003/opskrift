"use server";

const Action = async (prevState, formData) => {
  const resname = formData.get("resname");
  const preptime = formData.get("preptime");
  const cooktime = formData.get("cooktime");
  const portions = formData.get("portions");
  const difficulty = formData.get("difficulty");
  const cuisine = formData.get("cuisine");
  const instructions = formData.get("instructions");
  const mealTypes = formData.getAll("mealTypes");
  const ingredients = JSON.parse(formData.get("ingredients") || "[]");
 /*  const amount = formData.get("amount");
  const unit = formData.get("unit"); */
  await new Promise((resolve) => setTimeout(resolve, 1500));


  //catxh errors
  const errors = {};
if (!resname) errors.resname = true;
if (!instructions) errors.instructions = true;
if (!preptime) errors.preptime = true;
if (!cooktime) errors.cooktime = true;
if (!portions) errors.portions = true;
if (!difficulty) errors.difficulty = true;
if (!cuisine) errors.cuisine = true;

if (Object.keys(errors).length > 0) {
  return {
    success: false,
    message: "Udfyld de markerede felter",
    errors,
    values: {
    resname,
    preptime,
    cooktime,
    portions,
    difficulty,
    cuisine,
    instructions,
    mealTypes,
    ingredients,
  },
  };
}
  
 try {
    const res = await fetch("https://dummyjson.com/products/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: resname, preptime, cooktime, portions, difficulty, cuisine, instructions, mealTypes, ingredients,

      }),
    });

    if (!res.ok) {
      return { success: false, message: "Opskriften kunne ikke gemmes" };
    }

    const data = await res.json();
    if (!resname) {
      return {
        success: false,
        message: "Opskriftens navn skal udfyldes",
      };
    }
    
    return { success: true, message: `Opskriften ${resname} blev gemt` };
  } catch (error) {
    return { success: false, message: "Noget gik galt" };
  }
  
};

export default Action;
