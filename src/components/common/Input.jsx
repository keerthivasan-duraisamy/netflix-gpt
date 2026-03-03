import React from "react";

const Input = ({ label, type, value, onChange, placeholder, inputStyles }) => {
  return (
    <div className="flex flex-col gap-2 w-full">
      {label && <label className="text-sm font-semibold">{label}</label>}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`border p-2 rounded-lg outline-none focus:ring-2 transition-all ${inputStyles}`}
      />
    </div>
  );
};

export default Input;
