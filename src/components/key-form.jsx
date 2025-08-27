import { useForm } from "react-hook-form";
import { extendKey } from "./test";
import { capitalize } from "./test";
import { useState } from "react";

export default function KeyForm({ plaintext = "hello world", sendKeyInfo }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted, isSubmitting },
  } = useForm();

  const [keystatus, setKeystatus] = useState(false);

  const formSubmission = (e) => {
    const new_key = e.key.trim().replace(/\s+/g, "");
    const final_key = capitalize(extendKey(new_key, plaintext.length));
    console.log("extended key: ", final_key);
    sendKeyInfo(final_key);
    setKeystatus(true);
  };

  return (
    <form
      action="/"
      onSubmit={handleSubmit(formSubmission)}
      className="border-none grid grid-cols-1 justify-items-start w-85 md:w-100 m-2 justify-self-center
    p-2 rounded-lg bg-neutral-800 text-white shadow-md"
    >
      <label htmlFor="key" className="mx-2 my-1 text-gray-300">
        Enter the key of your choice
      </label>
      <section>
        <input
          className={`border-2 border-gray-300 rounded-md mx-2 w-60 md:w-75
        h-full hover:border-gray-500 p-2 focus:outline-blue-500 bg-gray-200 text-black mb-2`}
          type="password"
          id="key"
          name="key"
          {...register("key", {
            required: { value: true, message: "key cannot be empty" },
            minLength: {
              value: 1,
              message: "key must be atlease one character long!",
            },
            maxLength: {
              value: plaintext.trim().replace(/\s+/g, "").length,
              message: "key must be smaller than the plaintext.",
            },
            onChange: (e) => {
              setKeystatus(false);
            },
          })}
        />
        <button
          className={`border-none w-16 h-full rounded-md ${
            keystatus
              ? "bg-green-500 hover:bg-green-600"
              : "bg-blue-500 hover:bg-blue-600"
          } text-black`}
          disabled={keystatus}
        >
          {keystatus ? "edit" : "OK"}
        </button>
      </section>
      {errors.key && (
        <p className="text-sm text-red-500 mx-2 ">*{errors.key.message}</p>
      )}
    </form>
  );
}
