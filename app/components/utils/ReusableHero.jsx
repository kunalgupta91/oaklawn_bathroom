"use client";

export default function AboutHero({ heading, description, button }) {
  return (
    <section
      className="relative bg-cover bg-center pt-[50px] bg-no-repeat h-[75vh] flex items-center justify-center text-white text-center"
      style={{ backgroundImage: "url('/bathroom.png')" }}
    >
      <div className="bg-newNavyBlue bg-opacity-60 p-8 rounded-lg w-full h-full flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">{heading}</h1>
        <p className="text-lg md:text-xl mb-6">{description} </p>
        <Button
          text={button}
          onClick={() => console.log("Contact Us clicked")}
        />
      </div>
    </section>
  );
}

export const Button = ({ text, onClick }) => {
  return (
    <button
      className="bg-newOceanGreen text-white px-6 py-2 rounded-md hover:bg-newOceanGreen/80 transition duration-300"
      onClick={onClick}
    >
      {text}
    </button>
  );
};
