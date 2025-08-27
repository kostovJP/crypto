import { useForm } from "react-hook-form";
import { capitalize } from "./test";

export default function PlaintextForm({
  initial_text,
  sendPlaintextData,
  textRegistered,
  handleTextChange,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted, isSubmitting },
  } = useForm();

  const formSubmission = (e) => {
    const new_text = e.plaintext.trim().replace(/\s+/g, "");
    const final_text = capitalize(new_text);
    console.log("text added");
    sendPlaintextData(final_text);
  };

  return (
    <form
      action="/"
      onSubmit={handleSubmit(formSubmission)}
      className={`border-2 w-85 md:w-200 grid grid-cols-1 p-4 pb-2
                rounded-md m-2 justify-self-center bg-neutral-800 shadow-md`}
    >
      <label htmlFor="plaintext" className={`text-gray-300 ml-2 mb-1`}>
        Enter the plaintext to encrypt
      </label>
      <textarea
        onChange={() => {handleTextChange(false); }}
        className="bg-gray-200 rounded-md h-50 px-2 py-1"
        type="text"
        id="plaintext"
        name="plaintext"
        {...register("plaintext", {
          required: { value: true, message: "nothing to encrypt..." },
          minLength: {
            value: 1,
            message: "plaintext too short (expected minimum one character!) ",
          },
          onChange: (e) => {handleTextChange(false); }
        })}
        defaultValue={initial_text}
      ></textarea>
      {errors.plaintext && (
        <p className={`text-sm text-red-500`}>*{errors.plaintext.message}</p>
      )}
      <button
        className={`${textRegistered? "bg-green-500" : "bg-blue-500"} w-50 mt-2 justify-self-center rounded-md h-10
                ${textRegistered ? "hover:bg-green-600" : "hover:bg-blue-600"} hover:cursor-pointer`}
        type="submit"
        disabled={textRegistered}
      >
        {textRegistered ? "edit plaintext" : "confirm plaintext"}
      </button>
    </form>
  );
}
