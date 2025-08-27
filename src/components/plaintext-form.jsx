import { useForm } from "react-hook-form";

export default function PlaintextForm({ initial_text, sendPlaintextData }) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitted, isSubmitting },
  } = useForm();

  const formSubmission = (e) => {
    console.log(e.plaintext.trim().replace(/\s+/g, ""));
    sendPlaintextData(e.plaintext.trim().replace(/\s+/g, ""));
  };
  return (
    <form
      action="/"
      onSubmit={handleSubmit(formSubmission)}
      className={`border-2 sm: w-75 md:w-200 grid grid-cols-1 p-4 pb-2
                rounded-md m-2 justify-self-center bg-neutral-800 shadow-md`}
    >
      <label htmlFor="plaintext" className={`text-gray-300 ml-2 mb-1`}>
        Enter the plaintext to encrypt
      </label>
      <textarea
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
        })}
        defaultValue={initial_text}
      ></textarea>
      {errors.plaintext && (
        <p className={`text-sm text-red-500`}>*{errors.plaintext.message}</p>
      )}
      <button
        className={`bg-blue-500 w-50 mt-2 justify-self-center rounded-md h-10
                hover:bg-blue-600 hover:cursor-pointer`}
        type="submit"
      >
        confirm text
      </button>
    </form>
  );
}
