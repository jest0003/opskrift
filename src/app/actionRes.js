"use server";

const Action = async (formData) => {
  const name = formData.get("name");
  const amount = formData.get("amount");
  const unit = formData.get("unit");
  console.log(name, amount, unit);
};

export default Action;
